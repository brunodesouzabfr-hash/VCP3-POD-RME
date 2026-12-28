# Handoff da próxima execução

Leia AI_CONTEXT.md, docs/AUDIT_REPORT.md e docs/AUDIT_MATRIX.csv. Os checklists integrais ficam em docs/checklists. A matriz contém 176 linhas com status, critério, evidência e próxima ação. O diretório private e manifestos detalhados não devem entrar no Git.

## Bloqueios
O repositório GitHub foi confirmado privado para receber código e documentação do projeto. A integração com Vercel fica para uma etapa posterior. O frontend depende do catálogo local e não há API online. Conteúdo e variantes físicas pedem revisão local.

## Próximos passos
1. Reexecutar build e ensaios descritos em TEST_REPORT.md.
2. Confirmar que o repositório permanece privado antes de compartilhar novas alterações.
3. Validar fontes e variantes com responsáveis locais.
4. Definir SSO/RBAC, retenção e armazenamento autorizado para qualquer backend remoto.
5. Desenhar fluxos de checklist, incidente, turno e handover com dados sintéticos e barreiras de segurança.
6. Testar acessibilidade em 320, 375, 390, 768 e 1024 px, leitor de tela, 200%, safe areas e dispositivos autorizados.
7. Criar preview sintético somente após os gates de identidade e API.
8. Avaliar APK em fase separada.

Mantenha origem, revisão e ID dos documentos. Não inferir MTTR, causa, compatibilidade ou parâmetro. Sem comando industrial ou transferência externa.
