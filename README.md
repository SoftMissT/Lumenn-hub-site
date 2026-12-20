<div align="center">

<img src="./frontend/public/images/lumenn-hero-poster.jpg" alt="Lumenn Moovies Produtora" width="100%" />

# LUMENN MOOVIES PRODUTORA

**VFX, CGI, Pós-Produção Cinematográfica e Sistemas para Foundry VTT**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-0F0714?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-0F0714?style=for-the-badge&logo=react&logoColor=39FF14)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-0F0714?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-0F0714?style=for-the-badge&logo=tailwindcss&logoColor=39FF14)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-r187-0F0714?style=for-the-badge&logo=threedotjs&logoColor=E50914)](https://threejs.org/)
[![License](https://img.shields.io/badge/License-All_Rights_Reserved-E50914?style=for-the-badge)](./LICENSE)

[Site Oficial](https://lumenn-hub-site.vercel.app) · [GitHub @SoftMissT](https://github.com/SoftMissT) · [LinkedIn](https://www.linkedin.com/in/nelsonasilvaleme) · [Instagram](https://www.instagram.com/_nelsonaleme)

</div>

---

## Sobre o Projeto

Hub web oficial da **Lumenn Moovies Produtora** (Arujá, SP | CNAE `5912-5/02`), dirigida por **Nelson Antonio Silva Leme Gonçalves**. Reúne o portfólio de VFX, CGI e pós-produção audiovisual, o catálogo de sistemas e módulos para **Foundry VTT V14**, uma mesa interativa com **Dice Roller 3D em Three.js PBR** e um canal direto de briefing para novos projetos.

---

## Arquitetura de Rotas (HTML5 Semântico)

| Rota | Função | Destaques |
| :--- | :--- | :--- |
| `/` | **Início** | Hero cinematográfico sobre vídeo 1080p fixo, carrossel automático de destaques, métricas do estúdio e portal RPG |
| `/catalogo` | **Catálogo Completo** | Abas interativas (`Projetos`, `Foundry VTT`, `Edição & VFX`), lightbox com player YouTube, ficha técnica e publicações |
| `/rpg` | **Mesa RPG 3D** | Motor 3D de dados poliédricos (`d4` a `d100`) em Three.js PBR, som procedural e módulos Foundry VTT |
| `/contato` | **Briefing de Projeto** | Formulário acessível com validação inline, resumo de erros, cópia formatada do briefing e envio via `mailto` |
| `/privacidade` | **Privacidade (LGPD)** | Política de privacidade em conformidade com a Lei 13.709/2018 (ATPP, sem banco de dados e sem cookies de rastreio) |

---

## Destaques Técnicos

- **Fundo cinematográfico 1080p global**: vídeo renderizado em `1920x1080` (`30fps`, loop contínuo de 8s, `-g 8`, `+faststart`) rodando fixo atrás de todas as rotas, com fallback automático para poster estático em `prefers-reduced-motion`.
- **Dice Roller 3D PBR (`Three.js r187` puro)**:
  - Geometrias poliédricas reais (`Tetraedro`, `Cubo`, `Octaedro`, `Trapezoedro Pentagonal`, `Dodecaedro`, `Icosaedro`).
  - Atlas PBR procedural (`map`, `bumpMap`, `roughnessMap`, `emissiveMap`) com 3 presets em `MeshPhysicalMaterial`: **Obsidian Plum**, **Crimson Glass** e **Brushed Titanium**.
  - Sintetizador de áudio procedural em **Web Audio API** sincronizado com os 3 quiques físicos e resultado (crítico / falha crítica).
  - Loop movido a `THREE.Timer` (zero dependências depreciadas de `THREE.Clock`).
- **Segurança & LGPD**:
  - Headers HTTP de endurecimento em `frontend/next.config.ts` (`HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) e `poweredByHeader: false`.
  - Auditoria de privacidade documentada em [.lgpd/STATUS.md](./.lgpd/STATUS.md).

---

## Sistema Visual (Tokens)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--color-bg` | `#0F0714` | Canvas principal Dark Plum |
| `--color-surface` | `#1B0D22` | Cards e painéis elevados |
| `--color-plum-elevated` | `#271330` | Superfícies interativas e abas ativas |
| `--color-stroke` | `#381E44` | Bordas sutis e divisores |
| `--color-neon-green` | `#39FF14` | Tags HUD, foco acessível (`:focus-visible`) e status ativo |
| `--color-crimson` | `#E50914` | Uso cirúrgico: logo oficial, CTAs de Play e barras de progresso |
| `--color-text-primary` | `#FFFFFF` | Títulos e texto principal |
| `--color-text-secondary` | `#C6BCD1` | Texto de apoio (contraste `>= 4.5:1`) |

---

## Estrutura do Repositório

```text
Lumenn-hub-site/
├── frontend/
│   ├── app/
│   │   ├── catalogo/        # Página dedicada do catálogo e publicações
│   │   ├── contato/         # Formulário dedicado de briefing
│   │   ├── privacidade/     # Política de privacidade (LGPD)
│   │   ├── rpg/             # Mesa RPG 3D e ferramentas Foundry VTT
│   │   ├── globals.css      # Tokens Tailwind v4 e animações
│   │   ├── icon.svg         # Favicon oficial da Lumenn Moovies
│   │   ├── layout.tsx       # Layout raiz + GlobalCinemaBackdrop
│   │   └── page.tsx         # Home
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, LoadingScreen, GlobalCinemaBackdrop
│   │   ├── rpg/             # DiceScene (Three.js PBR), DiceRoller, FoundrySection, RpgTools
│   │   └── sections/        # Hero, Explorations, StudioTabs, Journal, Stats, RpgPreview
│   ├── data/                # Dados reais de projetos, repositórios e publicações
│   ├── lib/                 # Geometria poliédrica 3D, sintetizador de áudio e tipos
│   └── public/
│       ├── images/          # Poster 1080p do monólito 3D Lumenn
│       └── videos/          # Vídeo 1080p renderizado para o fundo global
├── .lgpd/                   # Registro de conformidade LGPD
├── LICENSE                  # Licença proprietária (Todos os direitos reservados)
└── README.md
```

---

## Desenvolvimento Local

Pré-requisito: **Node.js 20+**

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Scripts (`frontend/`)

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local de desenvolvimento (`next dev`) |
| `npm run typecheck` | Valida tipagem TypeScript sem emitir arquivos (`tsc --noEmit`) |
| `npm run build` | Gera o build otimizado de produção (`next build`) |
| `npm run start` | Executa o build de produção localmente (`next start`) |

---

## Propriedade Intelectual e Licença

**Copyright © 2026 Nelson Antonio Silva Leme Gonçalves / Lumenn Moovies Produtora. Todos os direitos reservados.**

Este repositório, seu código-fonte, identidade visual, vídeo, marca e assets são estritamente proprietários. É proibida a cópia, clonagem para redistribuição, modificação ou uso comercial sem autorização expressa por escrito. Consulte [LICENSE](./LICENSE) para os termos completos.

Contato comercial e licenciamento: **lumennmoovies@gmail.com**
