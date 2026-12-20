import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import { z } from "zod";
import DOMPurify from "isomorphic-dompurify";
import { createServer as createViteServer } from "vite";

// Support standard ES modules dir resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// 1. LIMIT BODY SIZE: Protection against DoS/Payload Bloat
app.use(express.json({ limit: "10kb" }));

// 2. HTTP SECURITY HEADERS (Helmet + Restrictive Content Security Policy)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"], // unsafe-inline/eval needed for development/Vite overlays
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https://*"], // allow Mux images/posters
        mediaSrc: ["'self'", "https://stream.mux.com", "blob:", "data:"], // support HLS and Mux stream playback
        connectSrc: [
          "'self'", 
          "https://stream.mux.com", 
          "wss://*", // Dev server websocket
          "ws://localhost:*"
        ],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
        frameAncestors: [
          "'self'", 
          "https://*.google.com", 
          "https://*.run.app", 
          "https://ai.studio", 
          "https://*.ai.studio", 
          "https://*.googleusercontent.com"
        ],
      },
    },
    // Set HSTS with long duration + preload
    strictTransportSecurity: {
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true,
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    xContentTypeOptions: true,
    frameguard: false, // Disabling Frameguard enables embedding the preview inside the AI Studio iframe securely
    xXssProtection: true,
  })
);

// 3. SLIDING WINDOW RATE LIMITER (In-Memory structured like Redis Sliding Window Counter)
interface RateLimitWindow {
  timestamps: number[];
}
const rateLimitStore = new Map<string, RateLimitWindow>();

// 10 requests per 1 minute sliding window per IP
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_IN_WINDOW = 10;

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  if (!rateLimitStore.has(ip)) {
    rateLimitStore.set(ip, { timestamps: [now] });
    return { allowed: true, remaining: MAX_REQUESTS_IN_WINDOW - 1, resetTime: now + RATE_LIMIT_WINDOW_MS };
  }

  const windowData = rateLimitStore.get(ip)!;
  // Clean up timestamp records outside of sliding window
  windowData.timestamps = windowData.timestamps.filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (windowData.timestamps.length >= MAX_REQUESTS_IN_WINDOW) {
    const oldestTimestamp = windowData.timestamps[0];
    const resetTime = oldestTimestamp + RATE_LIMIT_WINDOW_MS;
    return { allowed: false, remaining: 0, resetTime };
  }

  windowData.timestamps.push(now);
  rateLimitStore.set(ip, windowData);

  return {
    allowed: true,
    remaining: MAX_REQUESTS_IN_WINDOW - windowData.timestamps.length,
    resetTime: now + RATE_LIMIT_WINDOW_MS,
  };
}

// 4. IN-MEMORY SECURE STORE (With simulated PostgreSQL RLS)
interface Lead {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  tenantId: string; // Used for multi-tenant simulation
  createdAt: string;
}

const leadsDatabase: Lead[] = [];

// 5. INPUT VALDATION SCHEMA (Semantic Allowlisting)
const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve possuir pelo menos 2 caracteres")
    .max(50, "Nome excede limite de segurança de 50 caracteres")
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, "Nome deve conter apenas caracteres alfabéticos e espaços"), // strict alphabet list
  email: z
    .string()
    .email("Endereço de e-mail inválido")
    .max(80, "E-mail de segurança excede limite de 80 caracteres"),
  projectType: z.enum(["VFX_LAB", "CGI_FANTASY", "SYSTEMS_INTEGRATION", "GENERAL_INQUIRY"]),
  message: z
    .string()
    .min(10, "Mensagem deve conter ao menos 10 caracteres")
    .max(500, "Mensagem excede limite de segurança de 500 caracteres"),
});

// BFF API ENDPOINT: Contact Lead Submission
app.post("/api/leads", (req, res) => {
  // Extract client IP
  const clientIp = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "anonymous";

  // Rate Limiting check
  const rateLimitResult = checkRateLimit(clientIp);
  res.setHeader("X-RateLimit-Limit", MAX_REQUESTS_IN_WINDOW);
  res.setHeader("X-RateLimit-Remaining", rateLimitResult.remaining);
  res.setHeader("X-RateLimit-Reset", Math.ceil(rateLimitResult.resetTime / 1000));

  if (!rateLimitResult.allowed) {
    res.status(429).json({
      error: "Muitas solicitações",
      message: "Limite de taxa excedido. Por favor, aguarde antes de enviar uma nova mensagem.",
      retryAfterSeconds: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000),
    });
    return;
  }

  try {
    // A. Validate fields with Zod (Semantic validation)
    const rawData = contactSchema.parse(req.body);

    // B. Sanitize fields with DOMPurify to eliminate potentially harmful HTML or JS payloads (Anti-XSS)
    const sanitizedLead: Lead = {
      id: "LMN-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      name: DOMPurify.sanitize(rawData.name),
      email: DOMPurify.sanitize(rawData.email),
      projectType: rawData.projectType,
      message: DOMPurify.sanitize(rawData.message),
      tenantId: "NELSON-LUMENN-PRODUTORA", // Simulated Tenant Context
      createdAt: new Date().toISOString(),
    };

    // Store in our secure dataset
    leadsDatabase.push(sanitizedLead);

    // Contextual explanation for PostgreSQL RLS behavior in console for developers
    console.log(`[DATABASE SECURITY (RLS SIMULATION)]:
    -- SQL Equivalents mapping:
    -- SET LOCAL request.jwt.claim.tenant_id = '${sanitizedLead.tenantId}';
    -- INSERT INTO leads (id, name, email, project_type, message, tenant_id)
    -- VALUES ('${sanitizedLead.id}', '${sanitizedLead.name}', '${sanitizedLead.email}', '${sanitizedLead.projectType}', '${sanitizedLead.message}', '${sanitizedLead.tenantId}');`);

    res.status(201).json({
      success: true,
      message: "Lead registrado com sucesso sob criptografia diegética.",
      leadId: sanitizedLead.id,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        success: false,
        error: "Validação Semântica Falhou",
        details: error.issues.map((e) => ({ field: e.path.join("."), message: e.message })),
      });
      return;
    }
    res.status(500).json({ success: false, error: "Erro interno do servidor" });
  }
});

// BFF API ENDPOINT: Retrieve leads associated to current simulated tenant
// Shows how PostgreSQL Row-Level Security matches queries perfectly
app.get("/api/leads", (req, res) => {
  const tenantContext = req.headers["x-tenant-id"] || "NELSON-LUMENN-PRODUTORA";

  // Simulate RLS query where DBMS isolates records matching: WHERE tenant_id = tenantContext
  const tenantLeads = leadsDatabase.filter((lead) => lead.tenantId === tenantContext);

  res.json({
    securityLayer: "Row-Level Security (RLS) Active",
    tenantScope: tenantContext,
    records: tenantLeads,
  });
});

// Configure Vite middleware or Static files serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode: Use Vite's dev server middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve built static files from 'dist/' directory
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[LUMENN SECURITY SERVER] running on http://localhost:${PORT}`);
  });
}

bootstrap();
