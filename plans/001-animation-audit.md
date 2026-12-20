# Auditoria de Animações e UI/UX — Lumenn Hub Site

Base: `improve-animations` (Emil Kowalski's animation philosophy), `ui-ux-pro-max` e `power-design`.

## Achados corrigidos

| # | Severidade | Categoria | Localização | Achado | Correção aplicada |
| --- | --- | --- | --- | --- | --- |
| 1 | HIGH | Performance / Purpose | `frontend/components/layout/LoadingScreen.tsx` | Bloqueava o conteúdo por ~3,1s e animava `style.width` (dispara layout a cada frame) sem `prefers-reduced-motion`. | Reduzido para 900ms, trocado para `transform: scaleX()` na GPU e salto imediato sob `prefers-reduced-motion`. |
| 2 | HIGH | Performance | `frontend/components/layout/Navbar.tsx`, `Hero.tsx`, `GithubRepositories.tsx`, `Journal.tsx` | Uso de `transition-all` animando propriedades não-GPU. | Substituído por `transition-colors` e `transition-[transform,background-color,border-color,box-shadow]` com `cubic-bezier(0.23, 1, 0.32, 1)`. |
| 3 | HIGH | Accessibility | `frontend/app/globals.css`, `Hero.tsx`, `SelectedWorks.tsx`, `Stats.tsx`, `Journal.tsx`, `RpgPreview.tsx` | Falta de `prefers-reduced-motion`, foco visível ausente, modal sem `role="dialog"`/`Escape`, cards clicáveis em `div` sem teclado. | Adicionado `@media (prefers-reduced-motion: reduce)`, `useReducedMotion()`, `focus-visible`, `role="dialog"` + `Escape`, e `<button type="button">` nos cards. |
| 4 | MEDIUM | Style & Icons | `frontend/components/layout/Navbar.tsx`, `Hero.tsx`, `SelectedWorks.tsx`, `Journal.tsx`, `RpgPreview.tsx` | Uso de emojis (`🎲`) e glifos (`▶`, `↗`, `✕`, `→`) como ícones estruturais. | Substituídos por ícones SVG consistentes do `lucide-react` (`Dices`, `Play`, `ArrowUpRight`, `X`, `ExternalLink`, `ArrowRight`). |
| 5 | MEDIUM | Cohesion & Tokens | `frontend/app/globals.css` | Curvas e durações espalhadas e texto `--color-muted: #6B7A90` com contraste apertado no fundo escuro. | Centralizados `--ease-out`, `--ease-in-out`, `--duration-press`, `--duration-ui`, `--duration-modal` e elevado `--color-muted` para `#8292A8`. |
