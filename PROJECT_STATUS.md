# Atualização · 30/12/2026 — Mentor privado, curadoria, handover e planner

[Escopo, contrato, governança e instruções do piloto](docs/MENTOR_SHARED.md). Base main 5db28b4. Aba Mentor → Equipe, autenticação individual e concessões exatas família/tag, envio de lições, baseline, revisão de playbook, passagem e proposta PM. Revisão/devolução por outra conta, recebimento distinto, trilha de eventos, fonte/hash e foto sob demanda; planejamento apenas como prévia revisada. Sem migração do diário legado, sem dados reais ou ativação de serviço externo, sem autorização de intervenção.

Evidências locais: build TypeScript/Vite aprovado; 20 testes descobertos (19 aprovados, 1 skip por acervo binário privado ausente). tests/test_mentor.py: cinco ensaios de segurança, integridade, planner e backup. tests/mentor_shared_browser.py: PASS em loopback (3 contas distintas, recurso e revogação, foto, revisão/recebimento, prévia, cache/IDB e offline seguro, 320/390/1440). Regressões mentor_browser.py (público), technical_browser.py e team_browser.py (diário legado / fixture local) PASS. Chromium local alternativo necessário porque o executável padrão do ambiente está incompleto. Matriz preserva 182 IDs; técnicos: 2 PASS, 68 PARCIAL, 24 FAIL, 11 BLOQUEADO, 1 N/A. Nenhuma homologação física, SSO, implantação privada ou política institucional de retenção executada.

# Atualização · 30/12/2026 — Mentor RME, primeira etapa do blueprint

[Ler especificação, decisão e limites](docs/MENTOR_RME.md). Jornada, playbooks de consulta, triagem de risco, rascunhos de lição/baseline/handover e análise de relatos locais. A matriz não promove conteúdo candidato a procedimento homologado. Build TypeScript/Vite passou; suíte unittest: 14 aprovados, 1 pulado (acervo binário privado ausente). Mentor e regressão técnica no Chromium em loopback passaram (320/390/1440 px), incluindo risco/dúvida, rascunho com foto, exportação, offline e grupos de relatos filtrados. Não há homologação de campo, API de curadoria compartilhada ou KPIs operacionais.

# Atualização · 30/12/2026 — Manutenção e erros simples

[Manutenção e auditoria de erros](docs/MAINTENANCE_AUDIT.md): 75 propostas consultáveis, 9 categorias de serviço, 11 de erro, 17 famílias no diário, contagem por ativo/código ou categoria sem código. Relatos pendentes de revisão; não são OS autorizadas. Preservados registros locais e piloto privado.

# Atualização · 30/12/2026 — Soluções e segurança

[Relatório técnico e matriz de requisitos](docs/TECHNICAL_KNOWLEDGE.md). Busca direta por sintoma/código/VSOP, trechos, filtro de histórico e família, rascunho técnico local e intro Franco Romeu. Reconciliação dos originais e complemento privado; dados novos não incluídos no repositório. Build e regressão Chromium locais executados, sem homologação industrial.

# Diário privado de equipe · 29/12/2026

[Piloto de compartilhamento](docs/DIARIO_COMPARTILHADO.md) · servidor independente com credenciais individuais, fila cifrada, fotos e consulta entre turnos. Validado em loopback com duas sessões Chromium, sem operação industrial. A edição pública permanece local. A ativação depende de destino HTTPS interno, governança de identidade e autorização do site.
Evidências locais · 14 testes da suíte passaram. tests/team_browser.py confirmou duas sessões BLUE e RED, fotos, isolamento da fila por usuário, retomada após reemissão da chave e revogação. Testes de abertura, arquivo local, consulta, modo público e ronda passaram em Chromium. Nenhuma chave, base ou foto de teste incluída no Git.


# Atualização de 29/12/2026

[Turnos e ronda local](docs/SHIFT.md). Chromium passou na escolha obrigatória, guia, troca, registro offline com fotos, contagem e exportação, consulta à base e abertura. Dez testes unitários aprovados. Não houve ensaio em máquina, dispositivo físico nem sincronização. A matriz mantém 177 requisitos em aberto, incluindo os seis OPS com avanço parcial.

# Situação em 28/12/2026

A versão Horizonte Amazônico substitui a saída sintética pelo acervo aprovado. A integração usa a interface com introdução, a pesquisa documental e a matriz consolidada. O repositório é público. Os relatórios anteriores sobre a condição privada ou a demonstração descrevem outras versões. Consulte [evidências atuais](docs/FIELD_RELEASE.md), [publicação](docs/DEPLOYMENT_VERCEL.md) e [próxima sessão](docs/NEXT_HANDOFF.md).

## Histórico anterior

# Estado da versão 0.1.0

## Entrega local

A aplicação compilada, o servidor de leitura e o conjunto de dados privado funcionam no computador Cloud. O pacote portátil também inclui o inicializador para Windows. A instalação de Python 3.10+ é suficiente para consultar a versão já compilada. O build de desenvolvimento utiliza npm, React, TypeScript e Vite. A execução do inicializador em Windows físico permanece pendente de teste.

| Área | Verificação nesta entrega |
|---|---|
| Acervo | 159 anexos transferíveis, 126 DOCX com hash correspondente, 1.542 trechos conferidos no respectivo documento do TXT |
| Mídia | 1.706 ocorrências DOCX verificadas, 1.157 recursos únicos na base combinada, sem MP4 real no lote |
| Domínio | 17 famílias e sistemas, 23 componentes do catálogo POD, 89 hipóteses e 31 trilhas |
| Consulta | Busca por código, metadados e termos com expansão por sinônimos. Arquivados excluídos por padrão. Fichas de família e mapa funcional |
| Proveniência | Seção/trecho, SOP, data, revisão, origem e histórico quando documentados. Download do DOCX original |
| Multimídia | Galeria, detalhes, zoom, tela cheia, comparação, notas de sessão. Reprodução de MP4 e marcação temporal verificadas com arquivo gerado exclusivamente no teste |
| Assistência | Roteiro de diagnóstico, recuperação de evidência local, hipóteses vinculadas à família e encaminhamento seguro |
| PWA | Shell instalável, cópia seletiva de texto em IndexedDB habilitada por configuração do responsável e ação do usuário |
| Interoperabilidade | OpenAPI 3.1, JSON Schema, adaptador MCP stdio e token de leitura opcional. Nenhum cliente de IA corporativo conectado |
| Entrada contínua | Validação, deduplicação por conteúdo, origens, revisão de item e publicação local no próximo acesso à API |

## Ensaios

O ensaio do MCP inicializou a sessão stdio, enumerou as ferramentas e recuperou o documento D002 pela API local. O build passou no compilador TypeScript e no Vite. A suíte unittest passou em 10 testes, incluindo correspondência de bytes, vínculos, escopo, versão arquivada, integridade de importação, autenticação e vídeo em Chromium. Playwright verificou o caminho entre busca e trecho no DOCX, favorito, histórico, imagem e zoom, consulta guiada, alarme, trilha, mapa, navegação móvel a 390 px, tema e cópia offline após desconexão. A interface foi inspecionada também em 1440 px. Consulte tests/ para repetir. O ensaio de checklist institucional, certificação e liberação de trabalho não faz parte da versão.

## Lacunas

A vigência e a aplicabilidade por ativo físico exigem revisão do site. Três ZIPs anexados excederam o limite do Cloud. O ZIP de maquinário mencionado e o histórico integral da conversa de origem seguem indisponíveis. A pasta Windows informada pode ser utilizada na estação local com os comandos do README. O sistema mantém referências e evidências, sem inferir causas confirmadas ou resultados de MTTR.

Busca vetorial/embeddings, reconhecimento de componentes por foto, OCR, transcrição, RBAC/SSO corporativos, registros multiusuário, sincronização, APK e deploy permanecem planejados. Não foi realizado teste em campo, publicação no GitHub, deploy ou envio de documentos internos a provedor de IA.

## Atualização visual para celular
Paleta baseada na referência fornecida: laranja #FF9900, azul #146EB4, ardósia #232F3E, cinza #F2F2F2 e marinho #101E31. A barra inferior dá acesso a início, busca, VSOPs e salvos. A seção Identidade visual permite selecionar a arte original no navegador autorizado. O arquivo da águia exibido na conversa não foi disponibilizado no sistema de arquivos desta edição.

## Auditoria completa dos checklists

A matriz `docs/AUDIT_MATRIX.csv` e seu espelho JSON cobrem 106 critérios técnicos e 70 de UX/UI. A compilação e os testes locais passaram; consulte `docs/TEST_REPORT.md` para evidências e limitações. Resumo atual: técnico — 2 PASS, 43 PARCIAL, 45 FAIL, 15 BLOQUEADO, 1 N/A; UX — 49 PARCIAL, 15 FAIL, 4 BLOQUEADO, 2 N/A. A classificação conservadora separa funcionalidade real de planejamento e indisponibilidade de autorização/ambiente. A etapa de auditoria antecedeu o deploy da demonstração sintética.

## Distribuição no navegador

O mesmo frontend pode abrir por HTML local com snapshot privado ou como PWA de demonstração com fixture sintética. O uso no dispositivo não requer Python, Node ou privilégios de administrador. O checklist continua parcial em TEC-01, TEC-02 e TEC-09. Instalação e atualização no aparelho real, revogação offline, sincronização e APK assinado ainda precisam de validação ou implementação. TEC-08 é atendido parcialmente pelo deploy sintético na Vercel, confirmado READY. A publicação do acervo real depende de aprovação e arquitetura de acesso remoto.

## Backlog permanente — branch feature/rme-tech-intro
Snapshot de 176 requisitos históricos + 6 extensões VIS-08..11, OPS-18 e GOV-13 em apps/web/src/developmentBacklog.ts. Rota #/backlog com pesquisa, filtro e aceite, acessível no menu e home. AGENTS.md exige revisão e avanço elegível a cada sessão. Nenhum status histórico foi promovido a PASS. Build, testes de interface e reconciliação da matriz canônica com extensões ainda pendentes; não houve merge/deploy. Próxima ação: validar build e rota, integrar extensões na matriz JSON/CSV sem duplicar IDs, auditar cobertura visual por família e implementar ficha contextual com dados autorizados. Não incluir mídia interna em Git ou bundle.



## Guia por ação — 30/12/2026
Nova experiência por objetivo, quatro destinos e escolhas por toque; ronda, falha, rotina, estudo e passagem com jornada progressiva e registros compatíveis com stores existentes. Consultar docs/GUIA_RME.md e docs/RESOLUCAO_68.md. TRN-05 comprovado em teste de navegador; outros critérios técnicos não são promovidos sem sua evidência integral.
