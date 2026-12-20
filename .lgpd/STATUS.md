# LGPD Privacy Engineering Status

**Projeto**: Lumenn Hub Site (`frontend/`)
**Cenário**: A (Greenfield estático sem backend)
**Enquadramento declarativo**: ATPP — Agente de Tratamento de Pequeno Porte (Res. CD/ANPD nº 2/2022, Microempresa CNAE 5912-5/02)
**Última atualização**: 2026-12-20
**Canal do Titular (Art. 11 Res. 2/2022)**: `lumennmoovies@gmail.com`

## Escopo verificado no código
- **Sem banco de dados**: aplicação 100% estática no frontend, sem persistência de leads em servidor.
- **Sem cookies de rastreamento ou analytics**: nenhum SDK de tracking/ads em `frontend/`.
- **Formulário `/contato`**: processamento 100% local no navegador (estado React) para composição de `mailto:` ou cópia manual, com aviso de transparência (Art. 9º LGPD) e link para `/privacidade`.
- **Página `/privacidade`**: publicada com identificação do controlador, base legal (Art. 7º, V) e canal de atendimento ao titular.

## Requer validação externa (fora do código)
- Gestão da caixa de entrada `lumennmoovies@gmail.com` (exclusão periódica de briefings não contratados).
- Hospedagem Vercel (DPA padrão da Vercel para logs de acesso HTTP).
