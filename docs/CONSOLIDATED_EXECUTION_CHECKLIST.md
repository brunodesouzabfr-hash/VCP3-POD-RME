# VCP3 POD-RME — checklist consolidado de execução
Data: 28/12/2026. Baseline GitHub: main, eb8eb1a7500de679f31ae00b834a9868d5a56ad9 (repositório privado, permissão de escrita confirmada). Os cinco commits e os relatórios do repositório são a evidência recuperada da execução Codex; o histórico integral do chat Codex não está disponível neste contexto. Nenhum documento técnico ou foto de campo será enviado ao GitHub.

## 1. Inventário reconciliado e evidências
| Fonte | Resultado nesta execução | Próxima ação |
|---|---|---|
| S1 ZIP VSOP / S2 base MD, RAG JSONL, TXT | 126 DOCX, 126/126 hashes de documentos, 1542/1542 trechos textuais, 1668 registros totais | Confirmar revisão e aplicabilidade por ativo; repetir ingestão privada completa |
| S3 plano mestre/coleta | Quatro pares de arquivos com/sem (1) são idênticos por SHA-256 (inclui S2) | Manter IDs e critérios, não duplicar revisões |
| S4 expansão conhecimento | 57 falhas, 35 rotinas, 15 famílias de componentes, 37 fontes | Crosswalk com S6, revisão das propostas e conflitos |
| S5 ZIP visual | 1706/1706 hashes de ocorrência verificados nos DOCX; 1146/1146 hashes únicos no ZIP visual, 1940 âncoras | Curadoria individual, direitos e associação técnica; inventário não é homologação |
| S6 expansão operacional | 17 famílias, 89 falhas, 75 rotinas, 37 registros de inventário visual, 37 fontes e 23 componentes | Importar/conciliar em base privada; não ativar tarefas candidatas |
| S7 PDF Titan | PDF disponível, 112 páginas; edição e variante AMZ exigem revisão de escopo | Importar em quarentena local com referência por página; não homologar diagramas |
| S8 logo e fotos | Logo fornecida nesta solicitação, PNG 1254×1254; 28 fotos no ZIP + 9 avulsas, 37 hashes de arquivo distintos | Logo incorporada, fotos de campo ficam locais para identificação em curadoria |
| S9 prompt mestre | Prompt mestre integral recuperado da Library (1.316 linhas, seções 01–28); escopo confrontado com checklist 01 e planos | Manter crosswalk e rastreabilidade dos 23 entregáveis |
| S10 expansão multimídia 02 | MD e ZIP recuperados da Library; arquivo ZIP íntegro, 40 membros, 67 fontes, 31 trilhas, 32/32 fotos com hash correspondente, 143 registros RAG; 19 registros audiovisuais e 13 lacunas reportados no MD | Rever vínculos individuais, escopo e direitos; integrar o RAG complementar sem substituir o primário |
| S11 checklists UX/UI | As duas cópias anexadas são idênticas às cópias do projeto; README de protocolo v3 reafirma 70 diretrizes | Usar os critérios de aceite e registrar resultado por item; não declarar OK sem ensaio |

## 2. Estado do código e histórico
- Implementados no baseline: biblioteca React/TypeScript + API Python local, pesquisa lexical, documentos com referência, galeria, mapa conceptual, diagnóstico de consulta, treinamento, favoritos, PWA e snapshot HTML. OpenAPI e MCP stdio de leitura. Histórico de imports e opt-in de texto offline.
- Último commit registra demonstração Vercel sintética; não equivale a hospedagem operacional ou autorização de redistribuição. Não foi revalidado o deploy nesta sessão.
- Não encontrados issues ou PRs na consulta GitHub antes desta entrega. A branch de trabalho é isolada de main.
- Testes históricos: 10 unidades e navegador segundo PROJECT_STATUS.md e docs/TEST_REPORT.md. Testes desta sessão registrados separadamente; não confundir escopos.
- Checklist técnico/UX anterior: 176 critérios (106 técnicos + 70 UX), 2 PASS, 92 PARCIAL, 60 FAIL, 19 BLOQUEADO, 3 N/A. A classificação é baseline, não certificação.

## 3. Plano de execução por ordem de dependência
- [x] Reconciliar documentos, inventário privado, branch, commits e matriz.
- [x] Adicionar logo original com identificação VCP3 · GRU9, Cajamar-SP, entrada tecnológica, progresso indeterminado, dispensa, reduced motion, timeout e caminho para erro/offline.
- [x] Integrar logo à marca padrão existente; gerar ícones de instalação/favicon e incluir no build PWA/snapshot portátil sem adicionar dados operacionais.
- [ ] Rodar aceites visuais com 200%, teclado, orientação, leitor de tela e Android autorizado. A introdução passou em 320/375/390/768/1024/1440 px, dispensa, erro/timeout e reduced motion (tests/startup_browser.py).
- [ ] P0 — Governança/segurança: hierarquia e revisões, RBAC/SSO, audit log, política de retenção, bloqueio de conteúdo crítico, homologação local.
- [ ] P0 — Base privada: deduplicação, crosswalk catálogos S4/S6/S10, PDF em quarentena, compatibilidade modelo/série/firmware, registro de fontes, backup e teste restauração.
- [ ] P0/P1 — Identidade e UX: onboarding, fluxo busca/VSOP, reflow, contraste, foco, botões 44px, confirmação/desfazer, padronização e estados assíncronos.
- [ ] P1 — Protótipos transacionais com dados **sintéticos**: turno, planner, PM, ronda, checklist, NOK→incidente, OS, handover, recebimento. Não liberar operação sem regras aprovadas.
- [ ] P1 — Dados operacionais: SQLite/DB transacional com migrações, FKs, idempotência, versionamento e auditoria, sincronização e isolamento; política antes de conectar infraestrutura.
- [ ] P1/P2 — RAG: avaliação lexical, filtragem por variante, abstenção, busca semântica/híbrida, OCR, vision, grafo, evidência, catálogo de peças/alarme e diagramas sem inferência indevida.
- [ ] P1/P2 — Academy: trilhas, glossário, avaliações e acompanhamento, sem conceder certificação nem liberação técnica.
- [ ] P1 — Indicadores: compliance PM/checklist, MTTR, MTBF, downtime, recorrência somente de histórico confirmado; validar denominadores e janela.
- [ ] P2/P3 — PWA/APK em aparelhos reais; integração IA/MCP, armazenamento remoto, Vercel privado, CMMS, IoT/AR só com autorização e configurações homologadas. Não executar deploy nesta entrega.

## 4. Checklist completo de critérios (status conservador do baseline)
Os títulos abaixo são índice executável; critérios completos, fonte, ação e testes estão na matriz JSON/CSV e nos dois checklists originais. Marcar somente com evidência; PARCIAL não é concluído. A intro é um requisito adicional, não transforma automaticamente UX-03/10/21/30/36/57/63 em PASS integral.


### Técnico — 106

- [ ] **GOV-01** · P0 · PARCIAL — Inventário repo, stack, dependências e rotas
- [ ] **GOV-02** · P0 · PARCIAL — Governança de fontes, hierarquia, aprovação
- [ ] **GOV-03** · P0 · PARCIAL — Registro de versão e vigência
- [ ] **GOV-04** · P0 · PARCIAL — Isolamento e confidencialidade
- [ ] **GOV-05** · P0 · FAIL — Papéis e mínimo privilégio
- [ ] **GOV-06** · P0 · PARCIAL — Aprovação humana e risco
- [ ] **GOV-07** · P0 · BLOQUEADO — Proibição de controle de máquina
- [ ] **GOV-08** · P0 · FAIL — Auditoria append-only
- [ ] **GOV-09** · P0 · BLOQUEADO — Fluxo de revisão
- [ ] **GOV-10** · P0 · BLOQUEADO — Direitos e retenção
- [ ] **GOV-11** · P0 · BLOQUEADO — Emergência e escalonamento
- [ ] **GOV-12** · P1 · PARCIAL — Documentação e handoff
- [ ] **DAT-01** · P0 · PARCIAL — Ingestão idempotente de originais
- [ ] **DAT-02** · P0 · PARCIAL — Parsing DOCX/TXT/MD/PDF/OCR
- [ ] **DAT-03** · P1 · PARCIAL — Importação dos dois catálogos de falhas
- [ ] **DAT-04** · P0 · PARCIAL — Importação de rotinas
- [ ] **DAT-05** · P1 · PARCIAL — Ingestão ativos e componentes
- [ ] **DAT-06** · P1 · PARCIAL — Importação multimídia 02
- [ ] **DAT-07** · P0 · BLOQUEADO — Importação manual do PDF Titan
- [ ] **DAT-08** · P1 · PARCIAL — Fontes e pesquisa documental
- [ ] **DAT-09** · P1 · FAIL — Esquema relacional versionado
- [ ] **DAT-10** · P0 · PARCIAL — Validação de importações
- [ ] **DAT-11** · P1 · PARCIAL — Diretórios e contratos de dados
- [ ] **DAT-12** · P1 · PARCIAL — Conhecimento estático vs dinâmico
- [ ] **AST-01** · P1 · PARCIAL — Cadastro/ficha de ativo
- [ ] **AST-02** · P1 · FAIL — Identificação via QR e busca manual
- [ ] **AST-03** · P1 · PARCIAL — Dossiê das 6 máquinas POD
- [ ] **AST-04** · P2 · PARCIAL — Subsistemas de apoio
- [ ] **AST-05** · P2 · FAIL — Grafo de processo
- [ ] **AST-06** · P1 · PARCIAL — Taxonomia de componentes
- [ ] **VIS-01** · P1 · PARCIAL — Biblioteca visual pesquisável
- [x] **VIS-02** · P0 · PASS — Integridade e privacidade de mídia
- [ ] **VIS-03** · P2 · FAIL — Curadoria visual em lotes
- [ ] **VIS-04** · P1 · PARCIAL — Visualizador de imagem
- [ ] **VIS-05** · P2 · FAIL — Anotações derivadas
- [ ] **VIS-06** · P1 · PARCIAL — Biblioteca audiovisual
- [ ] **VIS-07** · P2 · FAIL — Evidência multimodal/OCR
- [ ] **PRT-01** · P1 · PARCIAL — Catálogo de peças
- [ ] **PRT-02** · P0 · FAIL — Compatibilidade de peças
- [ ] **PRT-03** · P1 · PARCIAL — Consumo vinculado
- [ ] **ELC-01** · P2 · FAIL — Electrical Intelligence
- [ ] **ELC-02** · P0 · FAIL — Diagramas
- [ ] **ELC-03** · P2 · FAIL — Sensores e automação
- [ ] **ELC-04** · P2 · FAIL — Biblioteca transportadores Águia
- [ ] **ELC-05** · P0 · FAIL — Diagnóstico elétrico restrito
- [ ] **RAG-01** · P1 · PARCIAL — Busca lexical local
- [ ] **RAG-02** · P0 · BLOQUEADO — Recuperação filtrada
- [x] **RAG-03** · P1 · PASS — Resultados explicáveis
- [ ] **RAG-04** · P2 · BLOQUEADO — Busca semântica/híbrida
- [ ] **RAG-05** · P2 · FAIL — Knowledge Graph
- [ ] **RAG-06** · P0 · PARCIAL — Resposta IA estruturada
- [ ] **RAG-07** · P0 · PARCIAL — Abstenção e conflitos
- [ ] **RAG-08** · P1 · FAIL — Avaliação de recuperação
- [ ] **RAG-09** · P2 · BLOQUEADO — Multimodal e caso semelhante
- [ ] **DIA-01** · P1 · PARCIAL — Diário de falhas
- [ ] **DIA-02** · P0 · PARCIAL — Classes de evidência
- [ ] **DIA-03** · P1 · PARCIAL — Árvores de diagnóstico
- [ ] **DIA-04** · P0 · PARCIAL — Catálogo de alarmes
- [ ] **DIA-05** · P2 · FAIL — RCA e classificação
- [ ] **DIA-06** · P1 · PARCIAL — Defeitos de qualidade
- [ ] **OPS-01** · P1 · FAIL — Login/seleção turno
- [ ] **OPS-02** · P0 · FAIL — Escala Marshall configurável
- [ ] **OPS-03** · P0 · FAIL — Horários e timezone
- [ ] **OPS-04** · P1 · FAIL — Home do turno
- [ ] **OPS-05** · P0 · FAIL — Scheduler PM
- [ ] **OPS-06** · P1 · FAIL — Checklist inicial e ronda
- [ ] **OPS-07** · P1 · FAIL — Preventivas por grupo
- [ ] **OPS-08** · P0 · FAIL — Estados de tarefa
- [ ] **OPS-09** · P0 · FAIL — Validação de cada resposta
- [ ] **OPS-10** · P0 · FAIL — NOK cria/vincula incidente
- [ ] **OPS-11** · P1 · FAIL — Ocorrência e histórico
- [ ] **OPS-12** · P0 · FAIL — Máquina de estados de incidente
- [ ] **OPS-13** · P0 · FAIL — Handover publicado
- [ ] **OPS-14** · P1 · FAIL — Recebimento de turno
- [ ] **OPS-15** · P1 · FAIL — Busca histórica
- [ ] **OPS-16** · P0 · FAIL — Aprendizado supervisionado
- [ ] **OPS-17** · P1 · FAIL — Registros de serviços/peças/OS
- [ ] **TRN-01** · P1 · FAIL — Training Academy
- [ ] **TRN-02** · P1 · PARCIAL — Trilhas didáticas multimídia
- [ ] **TRN-03** · P1 · PARCIAL — Manual autodidata e glossário
- [ ] **TRN-04** · P2 · PARCIAL — Avaliações e simulador
- [ ] **TRN-05** · P0 · PARCIAL — Limite da formação
- [ ] **KPI-01** · P1 · FAIL — Relatórios diário, semanal e mensal
- [ ] **KPI-02** · P0 · FAIL — PM Compliance
- [ ] **KPI-03** · P1 · FAIL — Checklist Compliance / NOK rate
- [ ] **KPI-04** · P0 · FAIL — MTTR / Downtime
- [ ] **KPI-05** · P0 · FAIL — MTBF
- [ ] **KPI-06** · P1 · FAIL — Repeat Failure
- [ ] **KPI-07** · P1 · FAIL — Indicadores adicionais
- [ ] **KPI-08** · P0 · FAIL — Sem histórico fabricado
- [ ] **TEC-01** · P1 · PARCIAL — PWA mobile-first/HTML
- [ ] **TEC-02** · P0 · PARCIAL — Offline real e cache
- [ ] **TEC-03** · P0 · FAIL — Fila de sync idempotente
- [ ] **TEC-04** · P0 · BLOQUEADO — Autenticação, sessão e API
- [ ] **TEC-05** · P0 · BLOQUEADO — Banco transacional e armazenamento privado
- [ ] **TEC-06** · P1 · FAIL — Exportação local restrita
- [ ] **TEC-07** · P1 · PARCIAL — GitHub/CI
- [ ] **TEC-08** · P1 · PARCIAL — Vercel/site privado
- [ ] **TEC-09** · P2 · BLOQUEADO — APK Android
- [ ] **TEC-10** · P2 · BLOQUEADO — AWS Quick/Claude e plugin/IA
- [ ] **TEC-11** · P3 · BLOQUEADO — CMMS
- [ ] **TEC-12** · P3 · N/A — Bookmarklet / scraping interno
- [ ] **TEC-13** · P3 · BLOQUEADO — IoT e preditiva
- [ ] **TEC-14** · P3 · BLOQUEADO — AR e visão avançada
- [ ] **TEC-15** · P1 · PARCIAL — Monitoramento da aplicação
- [ ] **TEC-16** · P1 · PARCIAL — UX/UI e acessibilidade
- [ ] **UX-01** · P1 · BLOQUEADO — Pesquisa de contexto: OPS, RME iniciante/experiente, planner, supervisor, curador e aprovador
- [ ] **UX-02** · P1 · PARCIAL — Jornadas enxutas: entrar→turno, buscar VSOP, scan→ficha, NOK→incidente, handover
- [ ] **UX-03** · P1 · PARCIAL — Performance e resiliência percebidas, lazy-load mídia, offline e erros de rede
- [ ] **UX-04** · P1 · PARCIAL — Padrões familiares (Jakob): abas, voltar, busca, filtros, diálogos e scanner
- [ ] **UX-05** · P1 · PARCIAL — Lei de Hick: disclosure progressivo, filtros avançados e defaults seguros
- [ ] **UX-06** · P1 · BLOQUEADO — Validar com usuários reais autorizados
- [ ] **UX-07** · P1 · PARCIAL — Protótipo rápido de fluxos completos e estados
- [ ] **UX-08** · P1 · PARCIAL — Avaliação heurística de Nielsen
- [ ] **UX-09** · P2 · BLOQUEADO — Iteração guiada por dados
- [ ] **UX-10** · P1 · PARCIAL — Primeiro uso e demonstração de valor
- [ ] **UX-11** · P1 · PARCIAL — Hierarquia visual
- [ ] **UX-12** · P1 · PARCIAL — Proximidade e alinhamento
- [ ] **UX-13** · P1 · PARCIAL — Agrupamento por tarefa
- [ ] **UX-14** · P1 · PARCIAL — Reconhecimento
- [ ] **UX-15** · P1 · PARCIAL — Acesso em até 3 toques (meta)
- [ ] **UX-16** · P1 · PARCIAL — Voltar previsível
- [ ] **UX-17** · P1 · PARCIAL — URLs e breadcrumbs de hierarquia
- [ ] **UX-18** · P1 · PARCIAL — Vazio informativo
- [ ] **UX-19** · P1 · PARCIAL — Busca, filtros e ordenação
- [ ] **UX-20** · P1 · FAIL — Onboarding 2–3 telas no máximo
- [ ] **UX-21** · P0 · PARCIAL — Feedback imediato
- [ ] **UX-22** · P1 · PARCIAL — Lei de Fitts
- [ ] **UX-23** · P0 · FAIL — Prevenção de erros
- [ ] **UX-24** · P0 · FAIL — Cancelar/voltar/desfazer/refazer
- [ ] **UX-25** · P0 · FAIL — Confirmação de ações destrutivas/críticas
- [ ] **UX-26** · P1 · PARCIAL — Validação no blur
- [ ] **UX-27** · P1 · PARCIAL — Limites visíveis
- [ ] **UX-28** · P1 · PARCIAL — Microcopy orientada à ação
- [ ] **UX-29** · P0 · PARCIAL — Erros acionáveis
- [ ] **UX-30** · P0 · PARCIAL — Sem dark patterns
- [ ] **UX-31** · P1 · PARCIAL — Sistema consistente
- [ ] **UX-32** · P1 · PARCIAL — Grid de 4/8 px
- [ ] **UX-33** · P1 · PARCIAL — Respiro
- [ ] **UX-34** · P1 · PARCIAL — Uma ação primária por tela
- [ ] **UX-35** · P1 · PARCIAL — Raio/sombra/borda/padding tokenizados
- [ ] **UX-36** · P0 · PARCIAL — Safe areas e teclado
- [ ] **UX-37** · P1 · FAIL — Modais dispensáveis
- [ ] **UX-38** · P1 · PARCIAL — Listas/tabelas
- [ ] **UX-39** · P1 · PARCIAL — Formulário em coluna única no mobile
- [ ] **UX-40** · P1 · PARCIAL — Dark mode verificado
- [ ] **UX-41** · P1 · PARCIAL — Escala tipográfica 3–4 níveis
- [ ] **UX-42** · P1 · PARCIAL — Corpo confortável
- [ ] **UX-43** · P1 · FAIL — Tokens de fonte e line-height
- [ ] **UX-44** · P1 · PARCIAL — Linhas de leitura
- [ ] **UX-45** · P0 · FAIL — Contraste texto AA
- [ ] **UX-46** · P0 · PARCIAL — Rótulos críticos íntegros
- [ ] **UX-47** · P2 · PARCIAL — Proporção de paleta
- [ ] **UX-48** · P0 · FAIL — Contraste não textual
- [ ] **UX-49** · P0 · PARCIAL — Nunca só cor
- [ ] **UX-50** · P0 · PARCIAL — Cores semânticas consistentes
- [ ] **UX-51** · P1 · FAIL — Neutros completos
- [ ] **UX-52** · P1 · FAIL — Tokens semânticos de cor
- [ ] **UX-53** · P0 · PARCIAL — Foco visível
- [ ] **UX-54** · P0 · FAIL — Texto ampliado e reflow
- [ ] **UX-55** · P1 · PARCIAL — Estados antes do default
- [ ] **UX-56** · P1 · FAIL — Uso de design tokens
- [ ] **UX-57** · P1 · PARCIAL — Estados assíncronos documentados
- [ ] **UX-58** · P1 · PARCIAL — Variantes de botão
- [ ] **UX-59** · P1 · FAIL — Inventário de componentes duplicados
- [ ] **UX-60** · P1 · PARCIAL — Documentação de uso
- [ ] **UX-61** · P1 · PARCIAL — API de componentes consistente
- [ ] **UX-62** · P2 · N/A — i18n/RTL
- [ ] **UX-63** · P1 · PARCIAL — Alvos de toque 44–48px
- [ ] **UX-64** · P1 · PARCIAL — Zona do polegar
- [ ] **UX-65** · P0 · FAIL — Espaçamento entre alvos
- [ ] **UX-66** · P1 · N/A — Gestos com alternativa
- [ ] **UX-67** · P1 · PARCIAL — Skeleton para conteúdo
- [ ] **UX-68** · P0 · PARCIAL — Sucesso e erro verificáveis
- [ ] **UX-69** · P1 · FAIL — Progresso multi-etapa
- [ ] **UX-70** · P0 · BLOQUEADO — Testes em aparelhos reais e acessibilidade

### UX/UI — 70

- [ ] **GOV-01** · P0 · PARCIAL — Inventário repo, stack, dependências e rotas
- [ ] **GOV-02** · P0 · PARCIAL — Governança de fontes, hierarquia, aprovação
- [ ] **GOV-03** · P0 · PARCIAL — Registro de versão e vigência
- [ ] **GOV-04** · P0 · PARCIAL — Isolamento e confidencialidade
- [ ] **GOV-05** · P0 · FAIL — Papéis e mínimo privilégio
- [ ] **GOV-06** · P0 · PARCIAL — Aprovação humana e risco
- [ ] **GOV-07** · P0 · BLOQUEADO — Proibição de controle de máquina
- [ ] **GOV-08** · P0 · FAIL — Auditoria append-only
- [ ] **GOV-09** · P0 · BLOQUEADO — Fluxo de revisão
- [ ] **GOV-10** · P0 · BLOQUEADO — Direitos e retenção
- [ ] **GOV-11** · P0 · BLOQUEADO — Emergência e escalonamento
- [ ] **GOV-12** · P1 · PARCIAL — Documentação e handoff
- [ ] **DAT-01** · P0 · PARCIAL — Ingestão idempotente de originais
- [ ] **DAT-02** · P0 · PARCIAL — Parsing DOCX/TXT/MD/PDF/OCR
- [ ] **DAT-03** · P1 · PARCIAL — Importação dos dois catálogos de falhas
- [ ] **DAT-04** · P0 · PARCIAL — Importação de rotinas
- [ ] **DAT-05** · P1 · PARCIAL — Ingestão ativos e componentes
- [ ] **DAT-06** · P1 · PARCIAL — Importação multimídia 02
- [ ] **DAT-07** · P0 · BLOQUEADO — Importação manual do PDF Titan
- [ ] **DAT-08** · P1 · PARCIAL — Fontes e pesquisa documental
- [ ] **DAT-09** · P1 · FAIL — Esquema relacional versionado
- [ ] **DAT-10** · P0 · PARCIAL — Validação de importações
- [ ] **DAT-11** · P1 · PARCIAL — Diretórios e contratos de dados
- [ ] **DAT-12** · P1 · PARCIAL — Conhecimento estático vs dinâmico
- [ ] **AST-01** · P1 · PARCIAL — Cadastro/ficha de ativo
- [ ] **AST-02** · P1 · FAIL — Identificação via QR e busca manual
- [ ] **AST-03** · P1 · PARCIAL — Dossiê das 6 máquinas POD
- [ ] **AST-04** · P2 · PARCIAL — Subsistemas de apoio
- [ ] **AST-05** · P2 · FAIL — Grafo de processo
- [ ] **AST-06** · P1 · PARCIAL — Taxonomia de componentes
- [ ] **VIS-01** · P1 · PARCIAL — Biblioteca visual pesquisável
- [x] **VIS-02** · P0 · PASS — Integridade e privacidade de mídia
- [ ] **VIS-03** · P2 · FAIL — Curadoria visual em lotes
- [ ] **VIS-04** · P1 · PARCIAL — Visualizador de imagem
- [ ] **VIS-05** · P2 · FAIL — Anotações derivadas
- [ ] **VIS-06** · P1 · PARCIAL — Biblioteca audiovisual
- [ ] **VIS-07** · P2 · FAIL — Evidência multimodal/OCR
- [ ] **PRT-01** · P1 · PARCIAL — Catálogo de peças
- [ ] **PRT-02** · P0 · FAIL — Compatibilidade de peças
- [ ] **PRT-03** · P1 · PARCIAL — Consumo vinculado
- [ ] **ELC-01** · P2 · FAIL — Electrical Intelligence
- [ ] **ELC-02** · P0 · FAIL — Diagramas
- [ ] **ELC-03** · P2 · FAIL — Sensores e automação
- [ ] **ELC-04** · P2 · FAIL — Biblioteca transportadores Águia
- [ ] **ELC-05** · P0 · FAIL — Diagnóstico elétrico restrito
- [ ] **RAG-01** · P1 · PARCIAL — Busca lexical local
- [ ] **RAG-02** · P0 · BLOQUEADO — Recuperação filtrada
- [x] **RAG-03** · P1 · PASS — Resultados explicáveis
- [ ] **RAG-04** · P2 · BLOQUEADO — Busca semântica/híbrida
- [ ] **RAG-05** · P2 · FAIL — Knowledge Graph
- [ ] **RAG-06** · P0 · PARCIAL — Resposta IA estruturada
- [ ] **RAG-07** · P0 · PARCIAL — Abstenção e conflitos
- [ ] **RAG-08** · P1 · FAIL — Avaliação de recuperação
- [ ] **RAG-09** · P2 · BLOQUEADO — Multimodal e caso semelhante
- [ ] **DIA-01** · P1 · PARCIAL — Diário de falhas
- [ ] **DIA-02** · P0 · PARCIAL — Classes de evidência
- [ ] **DIA-03** · P1 · PARCIAL — Árvores de diagnóstico
- [ ] **DIA-04** · P0 · PARCIAL — Catálogo de alarmes
- [ ] **DIA-05** · P2 · FAIL — RCA e classificação
- [ ] **DIA-06** · P1 · PARCIAL — Defeitos de qualidade
- [ ] **OPS-01** · P1 · FAIL — Login/seleção turno
- [ ] **OPS-02** · P0 · FAIL — Escala Marshall configurável
- [ ] **OPS-03** · P0 · FAIL — Horários e timezone
- [ ] **OPS-04** · P1 · FAIL — Home do turno
- [ ] **OPS-05** · P0 · FAIL — Scheduler PM
- [ ] **OPS-06** · P1 · FAIL — Checklist inicial e ronda
- [ ] **OPS-07** · P1 · FAIL — Preventivas por grupo
- [ ] **OPS-08** · P0 · FAIL — Estados de tarefa
- [ ] **OPS-09** · P0 · FAIL — Validação de cada resposta
- [ ] **OPS-10** · P0 · FAIL — NOK cria/vincula incidente
- [ ] **OPS-11** · P1 · FAIL — Ocorrência e histórico
- [ ] **OPS-12** · P0 · FAIL — Máquina de estados de incidente
- [ ] **OPS-13** · P0 · FAIL — Handover publicado
- [ ] **OPS-14** · P1 · FAIL — Recebimento de turno
- [ ] **OPS-15** · P1 · FAIL — Busca histórica
- [ ] **OPS-16** · P0 · FAIL — Aprendizado supervisionado
- [ ] **OPS-17** · P1 · FAIL — Registros de serviços/peças/OS
- [ ] **TRN-01** · P1 · FAIL — Training Academy
- [ ] **TRN-02** · P1 · PARCIAL — Trilhas didáticas multimídia
- [ ] **TRN-03** · P1 · PARCIAL — Manual autodidata e glossário
- [ ] **TRN-04** · P2 · PARCIAL — Avaliações e simulador
- [ ] **TRN-05** · P0 · PARCIAL — Limite da formação
- [ ] **KPI-01** · P1 · FAIL — Relatórios diário, semanal e mensal
- [ ] **KPI-02** · P0 · FAIL — PM Compliance
- [ ] **KPI-03** · P1 · FAIL — Checklist Compliance / NOK rate
- [ ] **KPI-04** · P0 · FAIL — MTTR / Downtime
- [ ] **KPI-05** · P0 · FAIL — MTBF
- [ ] **KPI-06** · P1 · FAIL — Repeat Failure
- [ ] **KPI-07** · P1 · FAIL — Indicadores adicionais
- [ ] **KPI-08** · P0 · FAIL — Sem histórico fabricado
- [ ] **TEC-01** · P1 · PARCIAL — PWA mobile-first/HTML
- [ ] **TEC-02** · P0 · PARCIAL — Offline real e cache
- [ ] **TEC-03** · P0 · FAIL — Fila de sync idempotente
- [ ] **TEC-04** · P0 · BLOQUEADO — Autenticação, sessão e API
- [ ] **TEC-05** · P0 · BLOQUEADO — Banco transacional e armazenamento privado
- [ ] **TEC-06** · P1 · FAIL — Exportação local restrita
- [ ] **TEC-07** · P1 · PARCIAL — GitHub/CI
- [ ] **TEC-08** · P1 · PARCIAL — Vercel/site privado
- [ ] **TEC-09** · P2 · BLOQUEADO — APK Android
- [ ] **TEC-10** · P2 · BLOQUEADO — AWS Quick/Claude e plugin/IA
- [ ] **TEC-11** · P3 · BLOQUEADO — CMMS
- [ ] **TEC-12** · P3 · N/A — Bookmarklet / scraping interno
- [ ] **TEC-13** · P3 · BLOQUEADO — IoT e preditiva
- [ ] **TEC-14** · P3 · BLOQUEADO — AR e visão avançada
- [ ] **TEC-15** · P1 · PARCIAL — Monitoramento da aplicação
- [ ] **TEC-16** · P1 · PARCIAL — UX/UI e acessibilidade
- [ ] **UX-01** · P1 · BLOQUEADO — Pesquisa de contexto: OPS, RME iniciante/experiente, planner, supervisor, curador e aprovador
- [ ] **UX-02** · P1 · PARCIAL — Jornadas enxutas: entrar→turno, buscar VSOP, scan→ficha, NOK→incidente, handover
- [ ] **UX-03** · P1 · PARCIAL — Performance e resiliência percebidas, lazy-load mídia, offline e erros de rede
- [ ] **UX-04** · P1 · PARCIAL — Padrões familiares (Jakob): abas, voltar, busca, filtros, diálogos e scanner
- [ ] **UX-05** · P1 · PARCIAL — Lei de Hick: disclosure progressivo, filtros avançados e defaults seguros
- [ ] **UX-06** · P1 · BLOQUEADO — Validar com usuários reais autorizados
- [ ] **UX-07** · P1 · PARCIAL — Protótipo rápido de fluxos completos e estados
- [ ] **UX-08** · P1 · PARCIAL — Avaliação heurística de Nielsen
- [ ] **UX-09** · P2 · BLOQUEADO — Iteração guiada por dados
- [ ] **UX-10** · P1 · PARCIAL — Primeiro uso e demonstração de valor
- [ ] **UX-11** · P1 · PARCIAL — Hierarquia visual
- [ ] **UX-12** · P1 · PARCIAL — Proximidade e alinhamento
- [ ] **UX-13** · P1 · PARCIAL — Agrupamento por tarefa
- [ ] **UX-14** · P1 · PARCIAL — Reconhecimento
- [ ] **UX-15** · P1 · PARCIAL — Acesso em até 3 toques (meta)
- [ ] **UX-16** · P1 · PARCIAL — Voltar previsível
- [ ] **UX-17** · P1 · PARCIAL — URLs e breadcrumbs de hierarquia
- [ ] **UX-18** · P1 · PARCIAL — Vazio informativo
- [ ] **UX-19** · P1 · PARCIAL — Busca, filtros e ordenação
- [ ] **UX-20** · P1 · FAIL — Onboarding 2–3 telas no máximo
- [ ] **UX-21** · P0 · PARCIAL — Feedback imediato
- [ ] **UX-22** · P1 · PARCIAL — Lei de Fitts
- [ ] **UX-23** · P0 · FAIL — Prevenção de erros
- [ ] **UX-24** · P0 · FAIL — Cancelar/voltar/desfazer/refazer
- [ ] **UX-25** · P0 · FAIL — Confirmação de ações destrutivas/críticas
- [ ] **UX-26** · P1 · PARCIAL — Validação no blur
- [ ] **UX-27** · P1 · PARCIAL — Limites visíveis
- [ ] **UX-28** · P1 · PARCIAL — Microcopy orientada à ação
- [ ] **UX-29** · P0 · PARCIAL — Erros acionáveis
- [ ] **UX-30** · P0 · PARCIAL — Sem dark patterns
- [ ] **UX-31** · P1 · PARCIAL — Sistema consistente
- [ ] **UX-32** · P1 · PARCIAL — Grid de 4/8 px
- [ ] **UX-33** · P1 · PARCIAL — Respiro
- [ ] **UX-34** · P1 · PARCIAL — Uma ação primária por tela
- [ ] **UX-35** · P1 · PARCIAL — Raio/sombra/borda/padding tokenizados
- [ ] **UX-36** · P0 · PARCIAL — Safe areas e teclado
- [ ] **UX-37** · P1 · FAIL — Modais dispensáveis
- [ ] **UX-38** · P1 · PARCIAL — Listas/tabelas
- [ ] **UX-39** · P1 · PARCIAL — Formulário em coluna única no mobile
- [ ] **UX-40** · P1 · PARCIAL — Dark mode verificado
- [ ] **UX-41** · P1 · PARCIAL — Escala tipográfica 3–4 níveis
- [ ] **UX-42** · P1 · PARCIAL — Corpo confortável
- [ ] **UX-43** · P1 · FAIL — Tokens de fonte e line-height
- [ ] **UX-44** · P1 · PARCIAL — Linhas de leitura
- [ ] **UX-45** · P0 · FAIL — Contraste texto AA
- [ ] **UX-46** · P0 · PARCIAL — Rótulos críticos íntegros
- [ ] **UX-47** · P2 · PARCIAL — Proporção de paleta
- [ ] **UX-48** · P0 · FAIL — Contraste não textual
- [ ] **UX-49** · P0 · PARCIAL — Nunca só cor
- [ ] **UX-50** · P0 · PARCIAL — Cores semânticas consistentes
- [ ] **UX-51** · P1 · FAIL — Neutros completos
- [ ] **UX-52** · P1 · FAIL — Tokens semânticos de cor
- [ ] **UX-53** · P0 · PARCIAL — Foco visível
- [ ] **UX-54** · P0 · FAIL — Texto ampliado e reflow
- [ ] **UX-55** · P1 · PARCIAL — Estados antes do default
- [ ] **UX-56** · P1 · FAIL — Uso de design tokens
- [ ] **UX-57** · P1 · PARCIAL — Estados assíncronos documentados
- [ ] **UX-58** · P1 · PARCIAL — Variantes de botão
- [ ] **UX-59** · P1 · FAIL — Inventário de componentes duplicados
- [ ] **UX-60** · P1 · PARCIAL — Documentação de uso
- [ ] **UX-61** · P1 · PARCIAL — API de componentes consistente
- [ ] **UX-62** · P2 · N/A — i18n/RTL
- [ ] **UX-63** · P1 · PARCIAL — Alvos de toque 44–48px
- [ ] **UX-64** · P1 · PARCIAL — Zona do polegar
- [ ] **UX-65** · P0 · FAIL — Espaçamento entre alvos
- [ ] **UX-66** · P1 · N/A — Gestos com alternativa
- [ ] **UX-67** · P1 · PARCIAL — Skeleton para conteúdo
- [ ] **UX-68** · P0 · PARCIAL — Sucesso e erro verificáveis
- [ ] **UX-69** · P1 · FAIL — Progresso multi-etapa
- [ ] **UX-70** · P0 · BLOQUEADO — Testes em aparelhos reais e acessibilidade

## 5. Entregáveis S9 — equivalência e pendências
Não copiar acervo/registro bruto para GitHub. Os nomes abaixo são contratos de entrega em ambiente autorizado, não obrigação de criar arquivos vazios.

| Artefato solicitado | Estado / equivalente |
|---|---|
| VCP3_MASTER_KNOWLEDGE_BASE.md | Parcial: PROJECT_KNOWLEDGE_BASE.md e base privada principal |
| VCP3_EXPANDED_RAG.jsonl | Parcial: índice primário e expansão S10; integração/avaliação pendentes |
| VCP3_EQUIPMENT_REGISTRY.json | Parcial: 17 famílias candidatas S6; ativos físicos não confirmados |
| VCP3_COMPONENT_LIBRARY.jsonl | Parcial: S4/S6 |
| VCP3_SPARE_PARTS_CATALOG.jsonl | Parcial: 23 referências candidatas; compatibilidade pendente |
| VCP3_FAILURE_DATABASE.jsonl | Parcial: 57 e 89 candidatos, crosswalk pendente |
| VCP3_ERROR_CODE_DATABASE.jsonl | Parcial: alarme documentado limitado, sem inventar códigos |
| VCP3_VISUAL_MANIFEST.jsonl | Parcial: manifesto/índice privado, hashes confirmados, curadoria pendente |
| VCP3_ELECTRICAL_LIBRARY.jsonl | Pendente: fontes específicas e diagramas homologados |
| VCP3_DIAGNOSTIC_TREES.json | Parcial: assistência de consulta; árvores avaliadas pendentes |
| VCP3_DAILY_CHECKLISTS.json | Parcial: rotina candidata; não executável |
| VCP3_PM_CHECKLISTS.json | Parcial: rotinas e referências VSOP; agenda não autorizada |
| VCP3_SHIFT_CONTROL_SPEC.json | Pendente: aprovar escala e regras |
| VCP3_TRAINING_MODULES.md | Parcial: trilhas S10 e interface |
| VCP3_SOURCE_REGISTRY.csv | Parcial: referências S4/S6/S10; licença e validade pendentes |
| VCP3_DOCUMENT_REVISION_REGISTRY.json | Parcial: registro privado, revisão homologada pendente |
| VCP3_OPERATIONAL_DATABASE.sql | Parcial: SQL/contrato S4, banco transacional não implementado |
| VCP3_KNOWLEDGE_GRAPH.json | Pendente: grafo real e validação |
| VCP3_RESEARCH_LOG.md | Parcial: planos, links, lacunas; pesquisa contínua rastreável |
| VCP3_VALIDATION_REPORT.md | Equivalente parcial: docs/AUDIT_REPORT.md e TEST_REPORT.md |
| VCP3_DATA_GAPS.json | Equivalente: docs/DATA_GAPS.json, revisão contínua |
| VCP3_NEXT_EXECUTION_HANDOFF.md | Equivalente: docs/NEXT_HANDOFF.md |
| VCP3_KNOWLEDGE_EXPANSION.zip | Pendente: pacote privado após QA, sem publicação externa |

## 6. Gate da entrega atual e rollback
- Sem alterações em dados técnicos, APIs industriais, permissões, armazenamento privado, identidade corporativa ou controle de máquinas.
- Revisar autorização de uso da marca antes de distribuição externa. A imagem solicitada é a única mídia acrescentada ao código; não se afirma homologação institucional.
- Branch de trabalho revisável; não fazer merge, deploy ou publicar conteúdo corporativo automaticamente.
- Se necessário, reverter apenas o commit de intro/checklist; o baseline permanece disponível.
