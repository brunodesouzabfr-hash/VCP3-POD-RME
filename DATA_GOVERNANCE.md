# Governança e retenção

| Classe | Exemplos | Tratamento |
|---|---|---|
| Código de projeto | Interface, servidor, contratos, testes sintéticos | Revisão antes de qualquer compartilhamento |
| Conteúdo interno restrito | DOCX, TXT integral, imagens, miniaturas, índices, registro de origem | Diretório privado em estação autorizada |
| Derivado em curadoria | Catálogos de falhas, checklists, trilhas, identificação visual | Fonte rastreável e status preliminar |
| Referência externa | Título, URL, aplicabilidade indicada | Link sob demanda, direitos de redistribuição a confirmar |
| Dados de sessão | Relato, evidência selecionada, favoritos, histórico | Relato em memória e IDs em sessionStorage |
| Cópia offline | Texto selecionado de um documento | Opt-in administrativo e seleção manual, remoção no próprio dispositivo |

O lote montado autoriza consulta no contexto privado da tarefa. Aprovação para GitHub, Vercel, agentes externos e distribuição corporativa constitui decisão separada. O código não usa telemetria nem credenciais corporativas. O servidor dispensa log de consulta por padrão. Uma futura política de auditoria deve especificar finalidade, acesso e retenção.

Os anexos transferidos permanecem na área de origem da tarefa. A base conserva as cópias DOCX verificadas em objetos por hash. No pacote, os materiais suplementares compactos ficam em private/fontes. O relatório registra o caminho observado na auditoria, o que pode diferir do caminho físico em outro computador. Uma atualização do índice deve conservar os hashes e versões anteriores em backup privado enquanto a política local exigir. A exclusão de originais e o descarte de cópias de dispositivo dependem do responsável. Não há expurgo automático definido.

O lote curado é a base inicial. Novas importações entram em private/imports.sqlite com nome, hash, origem e estado de liberação. Um revisor local atribui família e título. Homônimos com hashes diferentes permanecem independentes. Um conteúdo já presente na base canônica permanece acessível pelo ID original. A autorização de exibição documental não concede autorização para intervenção ou transferência a outro provedor.

## Mentor compartilhado (piloto privado)

Consulte [MENTOR_SHARED.md](docs/MENTOR_SHARED.md). Contas existentes não recebem escopo Mentor implicitamente. Permissões explícitas família/tag, histórico de eventos e revisão independente protegem os novos registros, não o diário legado. Dados em volume SQLite local restrito, foto sob demanda, API no-store, token somente em memória, nenhum armazenamento offline privado do Mentor. Não publicar dados, chaves, backups ou fotos no GitHub/Vercel. SSO, criptografia em repouso, política de retenção, governança do CLI, autorização do ambiente e controle do acervo continuam pendentes.
