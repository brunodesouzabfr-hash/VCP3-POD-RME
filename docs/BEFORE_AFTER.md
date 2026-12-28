# Baseline e estado após auditoria

## Baseline observado
O repositório já continha uma aplicação React, Vite e TypeScript, API Python, catálogo privado, service worker, PWA e testes. A PWA tinha navegação móvel e cópia textual offline opt-in. Não havia matriz dos checklists nem relatório completo de aceite.

## Alterações nesta execução
- Cópias dos dois checklists originais foram colocadas em docs/checklists.
- scripts/audit_matrix.py gera CSV e JSON para os 106 critérios técnicos e 70 critérios UX.
- AI_CONTEXT.md foi ampliado com domínio, inventário, proveniência, arquitetura, rotas, segurança e limites.
- Relatório, decisões, lacunas, guia Vercel e handoff foram adicionados.
- A preparação de Vercel fica documentada. Backend serverless, autenticação e storage privados ainda faltam. Nada foi publicado ou conectado.

## Limites
Não foram implementados SSO, RBAC, escala, checklist operacional, incidentes, handover, sincronização, KPIs, embeddings, OCR, APK ou deploy. Essas tarefas dependem de dados, políticas e autorização.
