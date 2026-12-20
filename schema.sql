-- ====================================================================
-- LUMENN MOOVIES PRODUTORA - ARCHITECTURE BLUEPRINT & DATABASE DDL
-- POSTGRESQL ROW-LEVEL SECURITY (RLS) & MULTI-TENANT DEFENSE BLUEPRINT
-- ====================================================================

-- 1. Create the tenant context lookup functions
-- In a Backend-for-Frontend (BFF) architecture, the session variables are injected before query execution,
-- which isolates records directly on the database engine.
CREATE OR REPLACE FUNCTION get_current_tenant() 
RETURNS VARCHAR AS $$
BEGIN
  -- Extracts context variables securely populated from the Express session or JWT claims
  RETURN COALESCE(
    current_setting('request.jwt.claim.tenant_id', true), 
    'ANONYMOUS_TENANT'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 2. Create the unified leads/contracts table with strict schemas
CREATE TABLE IF NOT EXISTS leads (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(100) NOT NULL CHECK (name ~ '^[a-zA-ZÀ-ÿ\s]+$'), -- Semantic DDL verification matching Zod regex
  email VARCHAR(150) NOT NULL,
  project_type VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  tenant_id VARCHAR(100) NOT NULL DEFAULT 'NELSON-LUMENN-PRODUTORA',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- 3. ENABLE ROW-LEVEL SECURITY (RLS)
-- This enforces that PostgreSQL checks policies for every SELECT, INSERT, UPDATE, or DELETE
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;


-- 4. CREATE RESTRICTIVE RLS POLICIES FOR TOTAL RECORD ISOLATION
-- Ensures that any reading or modification query is restricted exclusively to the active tenant

-- A. Tenant Select Isolation Policy: Matches active tenant_id exactly
CREATE POLICY leads_tenant_isolation_select_policy ON leads
  FOR SELECT
  USING (tenant_id = get_current_tenant());

-- B. Tenant Insert Isolation Policy: Restricts submissions to their own tenant context
CREATE POLICY leads_tenant_isolation_insert_policy ON leads
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant());

-- C. Tenant Update/Delete Isolation Policy (Restrictive, preventing write-over cross-tenants)
CREATE POLICY leads_tenant_isolation_write_policy ON leads
  FOR ALL
  USING (tenant_id = get_current_tenant())
  WITH CHECK (tenant_id = get_current_tenant());


-- ====================================================================
-- AUDIT LOGGING & ANTI-TAMPER PATTERNS (SENSITIVE DATA RETENTION)
-- ====================================================================

CREATE TABLE IF NOT EXISTS leads_audit_log (
  audit_id SERIAL PRIMARY KEY,
  lead_id VARCHAR(40),
  action VARCHAR(20),
  tenant_id VARCHAR(100),
  executed_by VARCHAR(100),
  executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE FUNCTION log_leads_changes_to_audit()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO leads_audit_log (lead_id, action, tenant_id, executed_by)
  VALUES (
    COALESCE(NEW.id, OLD.id),
    TG_OP,
    COALESCE(NEW.tenant_id, OLD.tenant_id),
    get_current_tenant()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER audit_leads_trigger
  AFTER INSERT OR UPDATE OR DELETE
  ON leads
  FOR EACH ROW
  EXECUTE FUNCTION log_leads_changes_to_audit();

-- ====================================================================
-- BFF QUERY INTEGRATION (NODE.JS SEQUEL/PG EXECUTIONS EXAMPLE)
-- ====================================================================
-- When the Express backend receives a secure request:
-- BEGIN;
-- SET LOCAL request.jwt.claim.tenant_id = 'NELSON-LUMENN-PRODUTORA';
-- SELECT * FROM leads; -- PostgreSQL will automatically filter entries based on RLS DDL above!
-- COMMIT;
