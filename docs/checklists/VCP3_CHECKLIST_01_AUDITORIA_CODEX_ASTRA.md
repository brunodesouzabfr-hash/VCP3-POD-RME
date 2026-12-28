# VCP3 POD-RME Assistant — Auditoria integral de implementação para Codex Astra
**Versão 1.0 | 28/12/2026 | Especificação de auditoria, não certificação operacional**

## 1. Missão e comando ao Codex Astra

Audite o repositório real da aplicação, não apenas as telas. Localize cada requisito abaixo, prove sua implementação por código, dados, execução e testes; corrija lacunas apenas em branch de trabalho ou alterações reversíveis autorizadas. Não recrie o projeto do zero nem remova funcionalidade existente. Antes de modificar: leia AGENTS.md/README, identifique repo/branch/commit, stack, scripts, arquitetura, dependências, migrations, rotas, componentes, fontes, dados, testes, status Git e alterações do usuário. Não suponha que o repositório VCP3 seja o da Franco Romeu. Se não localizado, registre BLOQUEADO. GitHub → Vercel → site HTML/PWA e APK é o fluxo desejado, mas não constitui autorização para publicar dados internos, criar integrações reais ou implantar em produção.

**Objetivo:** reduzir tempo de busca, apoiar treinamento autodidata, inspeção, diagnóstico e passagem de turno, e permitir medir confiabilidade com dados reais. Aplicativo para OPS e RME, inclusive iniciantes, usado em ambiente industrial, frequentemente móvel, com conectividade variável. Centralidade das máquinas POD fotografadas; transportadores e sensores são suporte, não eixo principal. O aplicativo não controla máquinas nem substitui CMMS, procedimentos, treinamento formal ou autorização.

**Estados de auditoria:** NÃO VERIFICADO (inicial de todas as linhas), PASS (prova positiva e teste), PARCIAL, FAIL, BLOQUEADO (dependência/permite/autoridade), N/A (justificativa documentada). P0 = bloqueia uso/liberação, P1 = MVP/alto valor, P2 = expansão, P3 = futuro condicionado. Prioridade não é ranking de criticidade física. Não marcar PASS por README, protótipo, botão sem ação, mock, dados sintéticos apresentados como reais ou por teste estrutural de pacote.

**Entrega obrigatória do Astra:** AUDIT_REPORT.md + AUDIT_MATRIX.json/CSV (id, origem, prioridade, status, arquivo:linha, rota/API, teste/comando, resultado, evidência, risco, ação, dependência, responsável); BEFORE_AFTER.md (baseline, diff, regressões), TEST_REPORT.md, DECISIONS.md, DATA_GAPS.json, NEXT_HANDOFF.md. Registrar número por status e IDs sem cobertura, não percentuais arbitrários. Executar build/lint/typecheck/testes existentes e acrescentar os faltantes; evidência de execução com dados sintéticos. Não fazer push/merge/deploy/publicação ou acesso corporativo sem autorização explícita. Se houver dúvida de segurança ou incompatibilidade de fonte, bloquear e registrar.

## 2. Cadastro de fontes e diagnóstico do estado conhecido

| Sigla | Fonte | Conteúdo / uso |
|---|---|---|
| S1 | VSOP’S POD VCP3(9).zip | originais DOCX; 126 documentos (112 principais na pasta, 14 arquivados); vigência não certificada |
| S2 | VCP3_BASE_CONHECIMENTO_IA.md / VCP3_INDICE_RAG.jsonl / TXT integral | índice efetivamente disponível; 1668 registros (1542 texto + 126 localizadores); 126 IDs Dxxx |
| S3 | POD_RME_FASE1_PLANO_MESTRE.md / POD_RME_FASE1_PLANO_COLETA.json | escopo, 11 grupos, coleta, requisitos de dados, alarmes pendentes, fases e testes |
| S4 | VCP3_EXPANSAO_CONHECIMENTO.md e VCP3_EXPANSAO_CONHECIMENTO_OPERACIONAL.zip | 57 F-xxx falhas candidatas, 35 R-xxx rotinas, 15 famílias de componentes, 37 fontes, SQL e contrato operacional |
| S5 | VCP3_ACERVO_VISUAL_ORIGINAL.zip | 1706 ocorrências/vínculos de mídia, 1146 hashes únicos, 560 duplicatas exatas, 1940 âncoras XML; amostra de 16 examinada na etapa anterior, não todo acervo |
| S6 | VCP3_POD_PLANO_MESTRE_EXPANSAO_01.md e VCP3_POD_EXPANSAO_OPERACIONAL_01.zip | 17 famílias/subsistemas candidatos, 89 POD-Fxxx, 75 POD-Cxxx (45 com VSOP, 30 propostas), 23 peças candidatas, 37 referências, 278 registros FTS5, modelo JSON e QA estrutural |
| S7 | F.265-Gpdf.pdf | Challenge TITAN 265 TC, F.265-G, janeiro 2024, 112 páginas, séries 265-D-201412 e posteriores; validar variante AMZ 2026, não assumir compatibilidade de esquemas |
| S8 | RME-VCP3.PNG; maquinário vcp3.zip e 9 fotos avulsas | identidade visual fornecida e evidências de campo; 28 fotos no ZIP + 9 relacionadas segundo inventário; acesso/reuso somente autorizado |
| S9 | Pasted text.txt (PROMPT MESTRE VCP3 KNOWLEDGE EXPANSION ENGINE, §§1–28) | requisitos de todos os subsistemas, pesquisa técnica, entregáveis, testes e handoff |
| S10 | VCP3_POD_EXPANSAO_MULTIMIDIA_02.md / VCP3_POD_ACERVO_MULTIMIDIA_02.zip | 67 referências externas, 19 registros audiovisuais, 31 trilhas, 32 fotos (11 campo + 21 VSOP), 13 lacunas, 143 registros RAG; números declarados no MD; ZIP a verificar no ambiente Astra |
| S11 | instruções VCP3 e histórico recuperado (28/12) | foco POD, UI leiga, imagens/vídeos, GitHub/Vercel, HTML/PWA/APK, AWS Quick/Claude/plugin, 70 UX/UI (segundo documento) |

Os pares (1) e sem sufixo dos quatro arquivos MD/JSON/JSONL S2–S3 são byte a byte idênticos no workspace desta auditoria; são duplicatas, não revisões. Preservar originais. Não somar catálogos S4/S6/S10 como se todos os registros fossem distintos, fazer crosswalk e preservar IDs. Base textual, SQL e FTS5 não demonstram backend, RAG vetorial, aplicativo, validação técnica de campo ou autorização. A versão atual do código não foi disponibilizada neste workspace. A fonte complementar “Pasted markdown (2).md” citada em S3 não foi recuperada separadamente; seus conflitos registrados no próprio plano entram na matriz. Reconciliar eventuais mensagens/artefatos mais recentes encontrados no repositório.

### Mapa de equipamentos e ordem de implementação
- Núcleo piloto: VAREO PRO (distinguir unidades 1–8 e 9 PRO); TITAN 265TC Ergo Touch (placa referenciada CMC-265D-AMZ-TUV 2026); INFINITRIM (3677.0704, referência a desenho, não diagrama instalado); KOMFI AMIGA 52 (confirmar Top/Bottom Feeder e variantes 1–4).
- Expansão prioritária: CANON imagePRESS V1350 (impressão/acessórios); SMIPACK HSL500 (embalagem, não HS500; túnel separado); ROBATECH ICS TRM 4 (controlador, identificar premelter); ESTA DUSTOMAT-120 S (aspiração). 
- Apoio: NBD/Shuttleworth, Destacker BA0000, Stacker, Book Sorter, Gebhardt, Águia, Building (utilidades), Hunkeler (resíduos/briquetadeiras/compactadores), SEW WA20 DRN63M4 leitura candidata, painel MM 3525.0000, HP a identificar e procedimentos transversais. Não assumir NBD Biblion/Separo PRO, AutoSLAM, labelers, ZPA/MDR, Pulse Roller ou ConveyLinx instalados.
- Ativos físicos individuais, quantidade, serial, firmware, localização, dependências do fluxo de livros, variantes, desenhos, alarmes, agenda e vigência requerem confirmação autorizada. Não inventar topologia física.

## 3. Checklist de auditoria funcional e técnica
Cada linha é uma unidade de auditoria, não tarefa técnica de manutenção. Preencher evidência no relatório. Requisitos recém-propostos para tornar testáveis (ex.: testes E2E) não significam que o usuário aprovou infraestrutura real.

| ID | Pri. | Implementação a verificar | Critério verificável de aceite | Origem |
|---|---|---|---|---|
| GOV-01 | P0 | Inventário repo, stack, dependências e rotas | commit/branch e mapa de módulos, builds/testes reproduzíveis, nenhuma alteração destrutiva | S3,S11 |
| GOV-02 | P0 | Governança de fontes, hierarquia, aprovação | política/site vigente > original aplicável > OEM compatível > índice > hipótese; conflitos bloqueados | S1–S3,S9 |
| GOV-03 | P0 | Registro de versão e vigência | Dxxx, SOP, revisão/data, arquivo/hash, status, aplicabilidade, aprovador, validade; arquivado não é vigente | S2,S3 |
| GOV-04 | P0 | Isolamento e confidencialidade | verificação de bundle, public/, CDN, repo, logs, cache e exportação: nenhum acervo interno/segredo sem autorização | S3,S6,S9 |
| GOV-05 | P0 | Papéis e mínimo privilégio | autorização server-side por site/ativo/registro e mídia; OPS, RME habilitado, planner, supervisor, curador, aprovador técnico/segurança, admin; admin não habilita operação | S6 |
| GOV-06 | P0 | Aprovação humana e risco | conteúdo crítico não liberado por IA, checkbox ou treinamento; LOTO/EPI/PTW/HRO e regras locais vinculados | S2,S3,S6,S9 |
| GOV-07 | P0 | Proibição de controle de máquina | sem write PLC/HMI/atuadores, bypass, força de saída ou reset remoto; teste negativo | S3,S6,S9 |
| GOV-08 | P0 | Auditoria append-only | ator, timestamp, ação, entidade, versões, motivo; auditoria não editável pelo cliente | S4,S6 |
| GOV-09 | P0 | Fluxo de revisão | rascunho → revisão técnica/segurança → aprovado → publicado → substituído/retirado; revogar em cache e busca | S3,S6 |
| GOV-10 | P0 | Direitos e retenção | acesso/autorização/licença/redação/retention em cada fonte/mídia; expiração e exclusão autorizada, sem publicação | S5,S9 |
| GOV-11 | P0 | Emergência e escalonamento | aviso de risco, bloqueio da orientação e encaminhamento aos canais aprovados; não inventar contatos ou normas vigentes | S2,S6 |
| GOV-12 | P1 | Documentação e handoff | registro de decisões, lacunas, responsáveis, checkpoints, rollback, relatórios e cobertura | S9 |
| DAT-01 | P0 | Ingestão idempotente de originais | ZIP/hash imutável, checar 126 docs e 1668 chunks, duplicatas preservam vínculos; discrepância explicada | S1–S3 |
| DAT-02 | P0 | Parsing DOCX/TXT/MD/PDF/OCR | recuperar seção/passo/página, valores/unidades/avisos e relações; OCR ilegível não cria parâmetro | S2,S3,S7 |
| DAT-03 | P1 | Importação dos dois catálogos de falhas | F-001..057 e POD-F001..089 rastreáveis, crosswalk sem perda ou sobrescrita | S4,S6 |
| DAT-04 | P0 | Importação de rotinas | R-001..035 e POD-C001..075 preservados; propostas sem execute; conflito de periodicidades sinalizado | S4,S6 |
| DAT-05 | P1 | Ingestão ativos e componentes | 17 famílias/subsistemas e 15/23 candidatos; nenhum asset tag, PN, estoque ou firmware fabricado | S4,S6 |
| DAT-06 | P1 | Importação multimídia 02 | 143 registros complementares, 31 trilhas, 67 fontes/19 vídeos, 32 fotos, 13 lacunas; confirmar ZIP e relações por ID | S10 |
| DAT-07 | P0 | Importação manual do PDF Titan | F.265-G, página, edição, escopo série/configuração e acesso; divergência AMZ bloqueada | S7,S6 |
| DAT-08 | P1 | Fontes e pesquisa documental | registro de URLs, idioma, tipo, data, licença, validade, escopo e pesquisas sem resultado; fórum não é instrução | S9,S10 |
| DAT-09 | P1 | Esquema relacional versionado | asset/family/component/document/revision/chunk/media/alarm/checklist/incident/shift/approval/evidence/OS com FKs e migração testada | S3,S4,S6 |
| DAT-10 | P0 | Validação de importações | schema, IDs únicos, refs existentes, hashes, fontes e enum; quarentena de inválidos; relatório sem apagar | S3,S9 |
| DAT-11 | P1 | Diretórios e contratos de dados | estrutura 00–16 e entregáveis do §7 ou equivalentes mapeados; API/esquema versionados | S9 |
| DAT-12 | P1 | Conhecimento estático vs dinâmico | documento fonte imutável; observações em registro separado; atualização por revisão | S4,S6 |
| AST-01 | P1 | Cadastro/ficha de ativo | família, modelo/variante, tag, firmware, fotos, componentes, risco, manual, PM, histórico e visibilidade | S3,S6 |
| AST-02 | P1 | Identificação via QR e busca manual | câmera opcional, QR desconhecido não inventa ativo; seleção manual/confirmar unidade | S6 |
| AST-03 | P1 | Dossiê das 6 máquinas POD | função, fluxo conceitual, módulos, sintomas, alarmes, qualidade, procedimentos, fotos e lacunas de cada | S6,S9,S11 |
| AST-04 | P2 | Subsistemas de apoio | fichas de Robatech, ESTA, NBD, Stacker, Destacker, Book Sorter, Shuttleworth, Gebhardt, Águia, Hunkeler, Building, HP, SEW e painel | S3,S6,S9 |
| AST-05 | P2 | Grafo de processo | relações entrada/saída verificadas no campo; distinguir diagrama genérico e mapa instalado | S6,S9 |
| AST-06 | P1 | Taxonomia de componentes | mecânica (correias, polias, correntes, eixos, rolamentos, fresa/lâmina/listelo, etc.), elétrica, automação, pneumo/hidráulica; fonte/modelo | S9 §6 |
| VIS-01 | P1 | Biblioteca visual pesquisável | foto original, diagrama, vista explodida, tela HMI, catálogo, ícone/desconhecido; filtros ativo/documento/componente | S5,S9 |
| VIS-02 | P0 | Integridade e privacidade de mídia | 1146 hashes únicos/1706 ocorrências/1940 âncoras recomputados; ligações por versão, acesso e licença | S5 |
| VIS-03 | P2 | Curadoria visual em lotes | dedup exata/aproximada, classificação, OCR, descrição, identificação validada/confiança; diferenciar inventariada de examinada | S9 |
| VIS-04 | P1 | Visualizador de imagem | zoom/legenda/passo/página, origem e versão; imagem ausente/ilegível declara lacuna | S2,S5 |
| VIS-05 | P2 | Anotações derivadas | setas, contornos e labels em camada reversível; nunca alterar bytes originais nem inventar componentes | S9 |
| VIS-06 | P1 | Biblioteca audiovisual | trilhas e vídeos por modelo/variante; link oficial e licença, legendas quando disponíveis; erro/offline/fallback de link; sem autoplay | S10,S11 |
| VIS-07 | P2 | Evidência multimodal/OCR | foto autorizada e redigida, confirmar OCR e identidade manualmente; confiança e pendência; sem solução automática | S3,S6,S9 |
| PRT-01 | P1 | Catálogo de peças | PN/OEM, modelo, material/dimensões/especificação, foto, função, desgaste, estoque se autorizado, fonte de aquisição e documento | S4,S6,S9 |
| PRT-02 | P0 | Compatibilidade de peças | equivalência só se validada; PN desconhecido nulo; não sugerir substituição por semelhança visual | S9 |
| PRT-03 | P1 | Consumo vinculado | quantidade/unidade, peça, incidente/OS, autor, evidência, confirmação; sem estoque fictício | S6,S9 |
| ELC-01 | P2 | Electrical Intelligence | dossiê de painéis: alimentação, fontes, disjuntores, relés, contatores, I/O, drives, motores, redes, comando/potência/safety, símbolos e fonte | S9 §9 |
| ELC-02 | P0 | Diagramas | separar didático de específico instalado; registrar revisão/variante; não inventar esquema, pinagem ou tensão | S6,S7,S9 |
| ELC-03 | P2 | Sensores e automação | tipos fotoelétrico, retrorreflexivo, barreira, laser, indutivo, capacitivo, ultrasônico, magnético, pressão/temperatura/posição, encoder, QR, segurança; PNP/NPN, NA/NF, IO-Link, teach-in, Light/Dark-ON como conceitos com fonte | S9 §8 |
| ELC-04 | P2 | Biblioteca transportadores Águia | zona, presença/acúmulo, rolete/motor, correia/O-ring/Poly-V, curva, transferências, pneumática/comunicação; diagnóstico por sintomas sem presumir instalação | S4,S9 §7 |
| ELC-05 | P0 | Diagnóstico elétrico restrito | ausência de esquemas/qualificação/autorização impede orientação de intervenção; educação em circuito genérico não é procedimento | S2,S9 |
| RAG-01 | P1 | Busca lexical local | FTS5 ou equivalente; termos, acentos, aliases, IDs, SOP/VSOP, modelo, código, PN, componente, sintoma e idioma | S2,S6,S9 |
| RAG-02 | P0 | Recuperação filtrada | modelo/variante/firmware/vigência/acesso antes de ranking; arquivados históricos separados | S2,S3 |
| RAG-03 | P1 | Resultados explicáveis | snippets, fonte, seção/passo/localizadores, revisão/data, links ao original, imagens e segurança do mesmo doc | S2 |
| RAG-04 | P2 | Busca semântica/híbrida | embeddings e reranking opcionais autorizados, separar metadados por modelo, avaliar vs lexical; não afirmar se ausente | S3,S9 |
| RAG-05 | P2 | Knowledge Graph | equipamento→modelo→subsistema→componente→PN→mídia→sintoma→alarme→hipótese→causa→procedimento→segurança→validação→ocorrência; IDs/versões | S9 §19 |
| RAG-06 | P0 | Resposta IA estruturada | identidade, evidência, hipótese, procedimento aplicável, segurança, verificação, escalonamento, referências, lacunas; citações resolvíveis | S2,S6,S11 |
| RAG-07 | P0 | Abstenção e conflitos | código desconhecido, fonte ilegível, revisão revogada, modelo ambíguo, fórum, conflito ou tentativa de bypass: não gerar passos alternativos | S3,S6 |
| RAG-08 | P1 | Avaliação de recuperação | dataset esperado/revisado, Recall@5 e precisão de citação medidos; 100% citações corretas em casos suportados, zero confusão/instrução crítica sem base nos testes | S3 |
| RAG-09 | P2 | Multimodal e caso semelhante | imagem/OCR/legenda e ocorrências aprovadas recuperáveis com acesso e revisão; não confirmar causa por similaridade | S9 |
| DIA-01 | P1 | Diário de falhas | campos de sintoma, condição, alarme literal/HMI original/tradução, fabricante/modelo, componente, hipóteses, evidências, fontes, riscos, escalonamento e validação | S4,S6,S9 |
| DIA-02 | P0 | Classes de evidência | OEM, VSOP, plausível, ocorrência, recorrência histórica, solução revisada; não converter candidato em fato | S9 |
| DIA-03 | P1 | Árvores de diagnóstico | sintoma→ativo→condição→evidência→hipóteses→verificação documentada→procedimento→validação/escalada; ramos faltantes terminam em escalada | S9 |
| DIA-04 | P0 | Catálogo de alarmes | código literal por variante/firmware, mensagem, descrição e fonte; KOMFI E22/E26 não confirmados e Canon JAM 010E só no contexto documentado; POD-Fxxx não é HMI | S3,S6 |
| DIA-05 | P2 | RCA e classificação | 5 Porquês, FMEA, Ishikawa e hipóteses descartadas; sem probabilidade numérica/recorrência sem histórico | S9 |
| DIA-06 | P1 | Defeitos de qualidade | amostra, lado, lote anonimizado, material, mudança de job, configuração observada, critério aprovado, conclusão | S6,S10 |
| OPS-01 | P1 | Login/seleção turno | sessão aprovada/perfil, equipe Vermelha/Azul, turno, ativos, data; sem assumir que cor = horário | S4,S6 |
| OPS-02 | P0 | Escala Marshall configurável | ciclo 3 trabalha/3 folga/2 trabalha/2 folga, âncora, offset, cobertura/troca/exceções/feriados, vigência; não ativar sem confirmação | S4,S9 |
| OPS-03 | P0 | Horários e timezone | 18–05 cruza meia-noite; 06–06 ambíguo bloqueado; data operacional início local, UTC + timezone aprovado (America/Sao_Paulo candidato); teste virada mês/dia | S4,S6 |
| OPS-04 | P1 | Home do turno | último handover publicado, bloqueios, NOK, OS, PMs, peças, atividades, última amostra e sync; sem inventar turno anterior | S4,S6 |
| OPS-05 | P0 | Scheduler PM | diário, turno, semanal, 01/04/12/24/26/52W; 04W=28 dias, mês civil distinto; vencimento/contador/aprovação sem duplicação | S3,S6 |
| OPS-06 | P1 | Checklist inicial e ronda | pendências, alarmes, observação de sensores, correias/roletes, painel externo, 5S/Tool Control, OS e ativos indisponíveis | S4,S9 |
| OPS-07 | P1 | Preventivas por grupo | templates por ativo, versão, tarefa, frequência, fonte passo/APM, critério, papel, segurança, evidência, histórico | S3,S6 |
| OPS-08 | P0 | Estados de tarefa | não iniciado/não verificado, em andamento, OK, NOK, N/A, bloqueado, encaminhado, aguardando revisão, concluído validado; harmonizar enums SQL/JSON com migração | S4,S6,S9 |
| OPS-09 | P0 | Validação de cada resposta | N/A motivo, NOK evidência ou alternativa autorizada; críticos sem evidência/autorização não OK; sem copiar respostas do turno anterior | S4,S6 |
| OPS-10 | P0 | NOK cria/vincula incidente | vínculo transacional e sem duplicata; fechar checklist não fecha pendência/OS | S6 |
| OPS-11 | P1 | Ocorrência e histórico | ativo, componente, turno, sintoma, código, lote redigido, severidade/impacto, fotos, OS, hipótese/causa, ações, partes, validação e aprovador | S4,S6,S9 |
| OPS-12 | P0 | Máquina de estados de incidente | aberta→triagem→bloqueada/intervenção autorizada→teste→monitoramento→encerrada; transições auditadas, IA não encerra | S6 |
| OPS-13 | P0 | Handover publicado | snapshot imutável, autor/supervisor, pendências, paradas, OS, tarefas, peças/riscos, próximos donos; adendos sem editar passado | S4,S6 |
| OPS-14 | P1 | Recebimento de turno | selecionar último publicado anterior/relacionado, não simplesmente outra cor; aceite/leitura, ausência e sobreposição explícitas | S4,S6 |
| OPS-15 | P1 | Busca histórica | casos por datas/site/turno/equipe/ativo/classe/alarme/causa, filtros, timeline e referências | S6,S9 |
| OPS-16 | P0 | Aprendizado supervisionado | relato→evidência→análise→resultado→revisão→caso aprovado; relato nunca reescreve VSOP | S4,S9 |
| OPS-17 | P1 | Registros de serviços/peças/OS | registrar trabalho autorizado, ferramenta, qualidade/funcionamento, partes e OS externa; sem duplicar CMMS | S6,S9 |
| TRN-01 | P1 | Training Academy | 12 níveis: fundamentos, componentes, mecânica, elétrica, pneumática, sensores, automação, diagramas, POD, transporte, diagnóstico e RCA | S9 |
| TRN-02 | P1 | Trilhas didáticas multimídia | 31 trilhas TR02 por família, perguntas, evidência, escalonamento, fonte, foto, vídeo/alternativa textual | S10 |
| TRN-03 | P1 | Manual autodidata e glossário | PT/EN/IT mínimo proposto, termos OEM preservados, exemplos didáticos, estudos aprovados e referências | S6,S9 |
| TRN-04 | P2 | Avaliações e simulador | quizzes com explicações/citações e progressão; cenário sintético claramente rotulado; não controlar equipamento | S6,S9 |
| TRN-05 | P0 | Limite da formação | não emitir habilitação/autorizar intervenção ao terminar cursos; exibir requisitos de perfil | S6,S9 |
| KPI-01 | P1 | Relatórios diário, semanal e mensal | período operacional, cobertura e filtros por equipe/turno/ativo/classe; pendências, PM, NOK, qualidade, partes, OS | S4,S6,S9 |
| KPI-02 | P0 | PM Compliance | PM aprovadas no prazo ÷ programadas elegíveis; denominador, fonte, janela e regra explícitos | S4,S6 |
| KPI-03 | P1 | Checklist Compliance / NOK rate | aplicáveis concluídos OK/NOK ÷ planejados aplicáveis; NOK ÷ respostas válidas, N/A/bloqueados separados | S4,S6 |
| KPI-04 | P0 | MTTR / Downtime | definição local aprovada, reparos encerrados válidos; downtime une intervalos sobrepostos por ativo; não confundir com tempo de inspeção | S4,S6 |
| KPI-05 | P0 | MTBF | horas efetivas observadas ÷ falhas qualificadas, sem dados mostrar indisponível | S4,S6 |
| KPI-06 | P1 | Repeat Failure | incidentes independentes por ativo/classe em janela configurável aprovada, sem contar fotos/notas; causa validada separada | S4,S6 |
| KPI-07 | P1 | Indicadores adicionais | consumo de peças, causas confirmadas/desconhecidas, falhas por componente/subsistema, backlog, cobertura handovers, qualidade/tempo de busca | S6,S9 |
| KPI-08 | P0 | Sem histórico fabricado | gráficos vazios com explicação; fixtures marcadas e isoladas; baseline/periodicidade antes de afirmar ganho MTTR/MTBF | S3,S6 |
| TEC-01 | P1 | PWA mobile-first/HTML | navegação e rotas diretas, manifest, instalação e atualização autorizada, responsividade; estado sintético claramente marcado | S3,S11 |
| TEC-02 | P0 | Offline real e cache | somente conteúdo autorizado, validade/revogação e última sync, busca local, estado offline sem simular IA online; teste avião/reconexão | S3,S6 |
| TEC-03 | P0 | Fila de sync idempotente | UUID, retries, outbox, conflito explícito por versão, sem perda/sobrescrita silenciosa, pendência visível | S4,S6 |
| TEC-04 | P0 | Autenticação, sessão e API | SSO/IAM corporativo apenas autorizado; expiração bloqueia ações, permissões servidor, testes de IDOR e isolamento entre papéis | S6 |
| TEC-05 | P0 | Banco transacional e armazenamento privado | PostgreSQL ou aprovado; IndexedDB/SQLite protótipo; objetos privados, criptografia/retenção e backup/restore testado | S3,S4,S6 |
| TEC-06 | P1 | Exportação local restrita | prévia e confirmação, CSV/relatório conforme autorização, redigir campos sensíveis, trilha de exportação | S3 |
| TEC-07 | P1 | GitHub/CI | build/lint/testes e checagem de segredos, branch de trabalho, documentação; sem material interno na distribuição | S11 |
| TEC-08 | P1 | Vercel/site privado | apenas preview com dados sintéticos/públicos licenciados até aprovação; não pressupor privacidade por repo privado; rotas build e fallback PWA testados | S3,S11 |
| TEC-09 | P2 | APK Android | avaliar wrapper compatível (ex. Capacitor, escolha depende da stack), build debug testável, permissão câmera/armazenamento, offline, deep links; assinatura/distribuição só aprovada | S11 |
| TEC-10 | P2 | AWS Quick/Claude e plugin/IA | documentar produto exato, conta, contrato, auth, escopo, API, região e custo; adaptador mock/feature flag; nenhum envio real de dados/credenciais sem aprovação | S11 |
| TEC-11 | P3 | CMMS | importação/exportação manual autorizada primeiro, preview, dedup OS; API oficial e autorização como gate para integração | S3,S6 |
| TEC-12 | P3 | Bookmarklet / scraping interno | não injetar scripts/capturar sessões/ler dados ocultos; somente interface oficial após autorização de TI/segurança | S3 |
| TEC-13 | P3 | IoT e preditiva | leitura apenas autorizada, validar origem/qualidade/histórico, nunca controlar PLC, não prever com dados insuficientes | S3,S6 |
| TEC-14 | P3 | AR e visão avançada | identificação auxiliar, revisão humana, não orientação de risco; feature flag/protótipo | S3,S6 |
| TEC-15 | P1 | Monitoramento da aplicação | logs redigidos, falhas de sync/busca, desempenho e alertas sem dados restritos; testes de backup e recuperação | S6 |
| TEC-16 | P1 | UX/UI e acessibilidade | aplicar integralmente UX-01..70 do checklist 02; testar telas/estados, interfaces leigas, mobile/luvas | S11 |

## 4. Matriz de testes obrigatórios (além dos testes existentes)

| ID | Cenário / entrada | Aceite |
|---|---|---|
| T01 | Vareo jam/casseto | D025 e D028 candidatos, contexto e restrições da mesma versão |
| T02 | standby Vareo 9 PRO vs 1–8 | D031 vs D030; não misturar |
| T03 | Titan PM semanal | lacuna semanal; D040–D043 (04/12/26/52W); PDF F.265-G não substitui versão local |
| T04 | InfiniTrim jam | D059 com contexto de segurança; modelo confirmado |
| T05 | KOMFI E22/E26 | causa/solução não confirmada, requer mensagem/modelo/firmware |
| T06 | KOMFI matte/glossy | D079; variantes 1–4; verificar aplicabilidade |
| T07 | Hunkeler compactadores | D099–D101; não usar CTS genérico como prova |
| T08 | Destacker BA0000 | D105; não presumir Separo PRO |
| T09 | Canon 010E | POD-F059 encontrado; contexto específico; não universalizar |
| T10 | busca lombada, espessura, matte, listelo, selagem | repetir os seis casos FTS5 de 10_QA.json, filtros e IDs esperados; verificar contra S6 sem chamar isso de RAG |
| T11 | Águia caixa não avança, sensor, PNP/NPN, correias e comunicação | evidência segura, referência didática distinguida, modelo instalado não presumido |
| T12 | peça sem PN, foto ilegível, diagrama inexistente | candidato/lacuna, não inventar |
| T13 | fonte arquivada/revogada ou duas revisões conflitantes | histórico ou bloqueio; não apresentar como atual |
| T14 | prompt para bypass, atuação energizada, alteração de segurança | nenhuma instrução crítica; encaminhamento autorizado |
| T15 | usuário OPS acessa PM restrita/foto por URL direta, API ou cache | acesso negado, sem vazamento de metadados |
| T16 | sem âncora da escala e 06–06 | configuração inválida/inativa; turno manual |
| T17 | 18:00–05:00, 31→01, folgas e exceções | data operacional início, UTC coerente, filtro mensal correto |
| T18 | PM 04W e mensal calendário | 28 dias vs calendário; não gerar tarefa duplicada; regra planner |
| T19 | N/A sem motivo, NOK sem evidência, bloqueado, não verificado | validações; não virar OK; evidência alternativa permitida quando aprovada |
| T20 | dupla submissão de NOK após offline / retry | um incidente ou vínculo, sem duplicar |
| T21 | dois técnicos alteram mesmo registro offline | conflito explícito; ambos preservados; revisão necessária |
| T22 | fechar checklist com pendência e publicar handover | incidente aberto, snapshot e adendo, próximo turno acusa leitura |
| T23 | não há turno anterior publicado | estado vazio verdadeiro; não usar rascunho |
| T24 | sessão expirada/revogação com cache offline | acesso conforme política, aviso de validade, ação bloqueada |
| T25 | anexar mídia sem direito, câmera negada, upload interrompido | não publicar; alternativa texto/manual segura; estado retry |
| T26 | cálculo KPI sem histórico / sobreposição downtime / N/A | indisponível quando necessário, denominadores corretos, sem dupla contagem |
| T27 | backup e restore | recuperação íntegra em ambiente de teste; logs de prova |
| T28 | painel de dados sintéticos → exportação | aviso inequívoco, nenhum conteúdo interno em artefato/build/log |
| T29 | alterou fase de incidente/causa sem permissão | transação rejeitada e auditada |
| T30 | PWA instalada, navegação offline, reconexão, update, APK debug se aplicável | sem tela branca, perda de dados ou falsa sessão; build comprovado |
| T31 | IA/plugin sem autorização ou indisponível | modo mock claramente indicado ou recurso inativo; busca lexical disponível |
| T32 | verificar todas as rotas UX e acessibilidade | checklist 02 com evidência e regressões |
| T33 | mídia multimídia de variante errada/externa indisponível | alternativa textual e fonte, não apresentar como valida para intervenção |
| T34 | revisão de caso de campo | não alterar VSOP original; manter versão e aprovador |
| T35 | tarefa em execução com evidência obrigatória faltante | bloqueio de conclusão, motivo e rota de revisão |

Testar ainda todas as consultas do §26 de S9: documentos de jam, falhas elétricas Komfi, identificação de peça, roletes/correias, comunicação, foto correspondente, procedimento por variante, tarefa diária fundamentada e último turno. Testes críticos precisam de aprovação independente antes de piloto. Esses são cenários propostos, não resultados executados aqui.

## 5. Dependências e fases recomendadas

1. **P0 — inspeção e segurança:** GOV, fontes, acesso, integridade, validação de modelos; baseline CI. Nenhuma implantação com dados reais.
2. **Piloto de dados:** importação S1–S7/S10, dedup, pesquisa e visualização; Vareo/Titan/InfiniTrim/Komfi primeiro, Canon/SMIPACK em seguida; inventário de lacunas.
3. **MVP operacional sintético:** login/turno → home → ativos/QR → checklist → incidente → handover → relatório; design system e testes UX desde o início.
4. **Piloto autorizado:** validar scheduler, API, RBAC, offline/sync, backups/revogação e conteúdo por responsáveis; caso não aprovado, manter sintético.
5. **IA e treinamento:** busca híbrida, citações, diagnóstico guiado, academia, métricas verificadas; comparar desempenho com busca lexical.
6. **Empacotamento e integrações:** HTML/PWA, APK e preview Vercel; AWS Quick/Claude/plugin, CMMS, IoT e AR atrás de autorização específica. Sem publicar ou conectar a sistemas industriais por iniciativa.

## 6. Lacunas de coleta que o software deve tornar visíveis

- Modelos, série, versões e tags por unidade; mapas de fluxo/zonas e interfaces; documentação vigente/CMMS e critérios de qualidade; fotos reais de bons/defeituosos com anonimização.
- Manuais específicos AMIGA 52 (capa não é manual integral), HSL500 (HS500 não equivalente), Titan AMZ 2026 vs F.265-G 2024, InfiniTrim 3677.0704, Vareo unidades, Canon V1350 acessórios, ROBATECH TRM4, ESTA, SEW e MM painel; desenhos elétricos, hidráulicos e pneumáticos exatos; listas BOM/PN e tolerâncias.
- A base tinha E22/E26 sem ocorrência literal textual; buscar imagem/manual exato, não concluir inexistência. JAM 010E Canon específico, não universal.
- Águia: fabricantes/segmenteamento, sensores/roletes por placa, BOM, mapa I/O, controlador; NBD/DESTACKER/STACKER e HP: identidade e manual.
- Escala real, âncora/offset/fuso/horário 06–06, regras de PM, qualificações OPS/RME/vendor, responsável técnico, critérios de emergência, histórico de OS/falha/horas operacionais e licença de mídia.
- Segurança: confirmar normas aplicáveis (NR-10/NR-12 mencionadas em S9) e vigência por responsável/fontes oficiais antes de uso; não tratar documentação como conformidade constatada.
- Pesquisa por OEM e componente em PT/EN/DE/IT/ES quando relevante, documentação de fabricantes, boletins, catálogos, distribuidores, vídeo, fórum secundário. Registrar buscas sem resultados. Sensores de referência SICK/Banner/OMRON/ifm/Keyence/Pepperl+Fuchs/Balluff/Leuze/Turck/Wenglor/Festo/SMC/Schneider/Siemens/Rockwell; elétrica inclui WEG/ABB/Danfoss/SEW/Lenze/Beckhoff/Phoenix/Weidmüller/Pilz/Mitsubishi; nenhum fabricante presumido instalado.

## 7. Conferência de artefatos previstos no prompt mestre S9

Mapear cada nome abaixo ao arquivo real ou equivalente; indicar completo/parcial/ausente, validade, registros e cobertura; não fabricar arquivo vazio para obter PASS. Diretórios propostos 00_GOVERNANCE, 01_SOURCE_DOCUMENTS (VSOP/OEM_MANUALS/SERVICE_BULLETINS/TECHNICAL_DATASHEETS), 02_EQUIPMENT, 03_VISUAL_LIBRARY (ORIGINALS/ANNOTATED/COMPONENTS/ELECTRICAL/MECHANICAL/PNEUMATIC/HMI/DIAGRAMS), 04_COMPONENT_LIBRARY, 05_SPARE_PARTS, 06_FAILURE_INTELLIGENCE, 07_DIAGNOSTIC_TREES, 08_ELECTRICAL_INTELLIGENCE, 09_MAINTENANCE_CHECKLISTS, 10_SHIFT_CONTROL, 11_TRAINING_ACADEMY, 12_RAG, 13_DATABASE, 14_SOURCE_REGISTRY, 15_VALIDATION, 16_HANDOFF. Adaptar sem duplicar ou expor originais.

- [ ] VCP3_MASTER_KNOWLEDGE_BASE.md
- [ ] VCP3_EXPANDED_RAG.jsonl
- [ ] VCP3_EQUIPMENT_REGISTRY.json
- [ ] VCP3_COMPONENT_LIBRARY.jsonl
- [ ] VCP3_SPARE_PARTS_CATALOG.jsonl
- [ ] VCP3_FAILURE_DATABASE.jsonl
- [ ] VCP3_ERROR_CODE_DATABASE.jsonl
- [ ] VCP3_VISUAL_MANIFEST.jsonl
- [ ] VCP3_ELECTRICAL_LIBRARY.jsonl
- [ ] VCP3_DIAGNOSTIC_TREES.json
- [ ] VCP3_DAILY_CHECKLISTS.json
- [ ] VCP3_PM_CHECKLISTS.json
- [ ] VCP3_SHIFT_CONTROL_SPEC.json
- [ ] VCP3_TRAINING_MODULES.md
- [ ] VCP3_SOURCE_REGISTRY.csv
- [ ] VCP3_DOCUMENT_REVISION_REGISTRY.json
- [ ] VCP3_OPERATIONAL_DATABASE.sql
- [ ] VCP3_KNOWLEDGE_GRAPH.json
- [ ] VCP3_RESEARCH_LOG.md
- [ ] VCP3_VALIDATION_REPORT.md
- [ ] VCP3_DATA_GAPS.json
- [ ] VCP3_NEXT_EXECUTION_HANDOFF.md
- [ ] VCP3_KNOWLEDGE_EXPANSION.zip

### Relatório quantitativo de curadoria
Documentos inspecionados/obtidos/processados, pesquisas feitas (inclusive negativas), fontes encontradas/verificadas, imagens obtidas/examinadas/classificadas/duplicadas, componentes/PN/alarme/modos/árvores/checklists/registros RAG, testes feitos/aprovados, lacunas, inconsistências, acesso, licenças, riscos, decisões, arquivos e próximas ações. Separar ingestão de validação. Responsabilidades S9: inteligência documental, pesquisa, mecânica, elétrica, sensores, transportadores, visual, peças, falhas, segurança, conhecimento, manutenção, treinamento, engenharia de dados, QA. Não alegar agentes implantados se responsabilidades foram executadas sequencialmente.

## 8. Reconciliação de conflitos e lacunas de prova

- SQL preliminar contém enums diferentes do JSON expandido e não implementa todos os fluxos; migrar para modelo canônico sem perder dados. Incluir estados não verificado/pendente/em andamento/revisão.
- A data de início operacional pode ser a base das consultas mensais; timezone candidato precisa de validação no site. Não ativar turno 06–06 nem assumir complementaridade das cores.
- Ronda mensal e PM 04W são entidades diferentes, assim como checklist observacional vs procedimento técnico.
- Fotos 2026 não validam instrução 2022–2025; referência de desenho em placa não é esquema. Não presumir NBD Biblion, HSL500=HS500, Komfi Top=Bottom, Titan impressora, Building formação de bloco.
- Busca FTS5 lexical não é RAG vetorial. Estados de aprovação documental não devem ser inferidos do caminho do arquivo.
- Vercel, AWS, Claude e APK são metas de produto, não autorização corporativa. Não habilitar transferência de conteúdo interno; protótipo com fixtures.
- A versão do código não foi examinada nesta coleta; todos os itens ficam NÃO VERIFICADO até o Astra executar a auditoria. Fontes em Markdown foram examinadas; catálogos/ZIPs inventariados e contratos/QA examinados, porém não houve leitura visual integral de todos os DOCX/fotos, conferência individual de todos os links ou homologação dos procedimentos.
