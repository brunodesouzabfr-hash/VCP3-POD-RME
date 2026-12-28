# VCP3 POD — base de contexto do projeto

## 1. Propósito

Aplicação de consulta técnica e treinamento para a operação Print on Demand do site Amazon VCP3, em Cajamar. Centra a recuperação de conhecimento em documentos, equipamentos de acabamento e impressão, componentes, mídia, sintomas, manutenção preventiva documentada e educação de técnicos. Não controla máquinas e não registra intervenções em produção.

## 2. Inventário de fontes lido pela aplicação

O lote de auditoria transferível incluiu 159 arquivos. O registro por hash reúne 150 conteúdos distintos, incluindo seis grupos de duplicatas byte a byte. As fontes principais são:

| Fonte | Conteúdo relacionado | Uso |
|---|---|---|
| VSOP’S POD VCP3(9).zip e DOCX avulsos | 126 documentos, 112 principais e 14 em pasta de versão | Procedimentos originais, sujeito a confirmação de vigência |
| VCP3_INDICE_RAG.jsonl | 1.668 registros | 1.542 trechos e 126 localizadores |
| VCP3_VSOP_CONSOLIDADO_INTEGRAL.txt | Extração textual dos 126 documentos | Conferir texto por bloco e origem |
| VCP3_INDICE_VISUAL.jsonl | 1.706 ocorrências, 1.146 hashes distintos | Relações visuais, âncoras e integridade |
| VCP3_EXPANSAO_CONHECIMENTO_OPERACIONAL.zip | falhas e checklists candidatos, peças, componentes, fontes | Catálogos preliminares e esquema |
| VCP3_POD_EXPANSAO_OPERACIONAL_01.zip | 17 famílias/sistemas, 89 falhas, 75 checklists, 23 componentes e 37 referências | Expansão operacional candidata |
| VCP3_POD_ACERVO_MULTIMIDIA_02.zip | 67 referências externas, 31 trilhas, 32 fotos, 13 lacunas | Treinamento e mídia adicional |
| POD_RME_FASE1_PLANO_MESTRE e PLANO_COLETA | plano e inventário | Planejamento, sem prova de implementação |
| F.265-G e material visual | manual Titan e fotos identificadas | Confirmar revisão e variante antes de usar |
| RME-VCP3.PNG e maquinário vcp3.zip | identidade e referências de campo citadas | Autorização e arquivo original pendentes no Cloud |

Os primeiros seis fontes estruturais não são todos transferíveis neste ambiente. Uma auditoria de hash local marcou 126/126 arquivos DOCX avulsos com correspondência ao índice RAG. A verificação recuperou 1.542/1.542 trechos nos respectivos blocos do TXT. A ingestão conferiu 1.706 membros visuais citados por hashes. Esses checks são de integridade e extração, não de aprovação técnica. A imagem de campo fornecida na conversa não está disponível como arquivo local para o pacote da auditoria.

Os planos enumeram outras fontes suplementares: manuais OEM, desenhos, fontes abertas, boletins, catálogos, fotos, vídeos, casos, filtros FTS5 e uma base SQLite de apoio. Os registros dos checklists completos não substituem o inventário original. O conjunto local possui 31 trilhas didáticas e 1.157 recursos de imagem únicos; não existe MP4 de operação no lote local. Os vídeos são referências em catálogo.

## 3. Famílias e concentração documental

| Família/grupo | Documentos no índice | Trilhas |
|---|---:|---:|
| VAREO | 31 | 5 |
| KOMFI | 26 | 5 |
| INFINITRIM | 18 | 4 |
| TITAN | 12 | 4 |
| OUTROS PROCEDIMENTOS | 11 | 0 |
| NBD | 8 | 0 |
| DESTACKER | 6 | 0 |
| GEBHARDT | 6 | 0 |
| BUILDING | 3 | 0 |
| HUNKELER | 3 | 1 |
| STACKER | 2 | 0 |
| CANON | sem VSOP no índice base | 4 |
| SMIPACK | sem VSOP no índice base | 2 |
| ROBATECH | sem VSOP no índice base | 1 |
| ESTA | sem VSOP no índice base | 1 |
| SEW / MOTOR | consulta de acionamento | 1 |
| SENSORES / transporte | educação conceitual | 3 combinadas |

Ausência de um VSOP indexado para Canon não significa ausência de documentação autorizada. As famílias Canon, SMIPACK e periféricos vêm de inventários e registros suplementares. Preservar distinção entre procedimento local, manual OEM e conteúdo de treinamento.

## 4. Dados estruturados e IDs

- D001–D126 identificam documentos no índice RAG. O arquivo e caminho não substituem código, revisão e data da fonte.
- M-... identifica recursos visuais derivados por conteúdo; a âncora XML conserva parágrafos relacionados.
- F-001–F-057 e R-001–R-035 pertencem à expansão de conhecimento original. POD-F001–POD-F089 e POD-C001–POD-C075 pertencem à expansão operacional. IDs diferentes não devem ser tratados como o mesmo registro sem crosswalk.
- POD-P001–POD-P023 são componentes/peças candidatos. 15 famílias da expansão inicial e 23 peças da expansão posterior têm estruturas complementares.
- TR02-001–TR02-031 identificam trilhas de estudo.
- EXT02-... identifica referências externas da multimídia.
- SOP-VCP3 é código da fonte. A revisão e a data são metadados documentais e a aprovação continua pendente.

A base inicial tem 13 códigos SOP com documentos em mais de uma versão. Não escolher automaticamente a maior revisão ou data. A vigência deve ser confirmada pela governança local.

## 5. Componentes atuais da aplicação

| Área | Comportamento funcional atual |
|---|---|
| Busca | normaliza acentos, nomes e sinônimos; busca código literal, modelo, título, chunk, sintoma e grupo; arquivados fora do padrão |
| Ficha | fabricante e modelo de referência, função, estado de identificação, procedimentos, hipóteses e trilhas relacionadas |
| Procedimento | trechos organizados por seção, metadados, âncoras, fonte do documento e descarga do DOCX original |
| Mídia | galeria, filtros, thumb local, zoom, tela cheia, comparação e marcação temporária de foto; vídeo suporta MP4 importado |
| Diagnóstico | formulário com família, sintoma, código literal, frequência, contexto, verificações e evidências; recupera fontes, não causas |
| Treinamento | 31 trilhas, fontes, pontos de escalada e pergunta didática |
| Alarmes | somente códigos literais presentes no candidato de falha, com rótulo e fonte; não classifica todos os alarmes de OEM |
| PWA | manifest, service worker para shell, barra de atalhos mobile e tema. IndexedDB guarda texto selecionado quando o servidor permite |
| Ingestão | auditoria de hashes e JSON; staging de documentos/mídia adicionais requer autorização manual no ambiente local |
| Integração | OpenAPI, JSON Schema e MCP stdio para consulta no host local |

## 6. Stack e limites de runtime

Frontend React 19, TypeScript, Vite 6, CSS próprio e lucide-react. API em Python 3.10+ com HTTP server stdlib. Ingestão utiliza Pillow, pypdf e ffmpeg/ffprobe opcional. A API lê private/catalog.json e objetos imutáveis. IndexedDB é usado só para cópias textuais aprovadas localmente.

O app serve em loopback na versão local. RME_API_TOKEN, se definido, é um token compartilhado. Isso não é SSO ou RBAC. Não existe persistência transacional online, API corporativa, sincronização de usuários ou workflow auditado.

## 7. Segurança de conteúdo

A aplicação distingue fonte textual, status de pasta, observação visual, hipótese e conteúdo educacional. Vareo 1–8 e 9 PRO requerem separação. Titan F.265-G de 2024 não confirma equipamento AMZ 2026. Komfi não confirma variantes Top/Bottom Feeder. HSL500 não equivale a HS500. Não presumir NBD Biblion, Águia controladores, ZPA/MDR ou versões de sensores. PNP/NPN, NA/NF, Light/Dark-ON e diagramas são conceitos didáticos, não indicação de instalação.

Nenhum parâmetro deve ser extraído de fotografia. Part number, equivalência, material, estoque, tensão, ligação, localização e causa ficam nulos até validação. Alertas devem ter rótulo textual e encaminhamento local.

## 8. Testes e auditoria

A matriz integral está em docs/AUDIT_MATRIX.csv e .json. Os arquivos-fonte dos checklists estão em docs/checklists. Resultado e limites de build, unittest, browser, segurança, a11y, performance e Vercel são registrados em docs/TEST_REPORT.md. Itens marcados BLOQUEADO dependem de acesso institucional ou hardware. Itens FAIL exigem implementação. Itens PARCIAL exigem concluir subcritérios.

## 9. Preparação para evolução

A sequência de gates é: aprovação de fontes, privacidade e ameaça; autenticação/RBAC e armazenamento aprovado; workflow de checklist, incidente, turno/handover com transações e auditoria; teste com dados sintéticos; piloto autorizado; depois IA externa e APK. Vercel está descrita em docs/DEPLOYMENT_VERCEL.md. O build atual não contém API serverless e não pode funcionar online sem backend. Não enviar a base privada a repositório, bundle, CI, IA, analytics ou Vercel sem autorização específica.
