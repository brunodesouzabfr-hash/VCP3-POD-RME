// Gerado por scripts/audit_matrix.py
export const developmentBacklog = [
  {
    "id": "GOV-01",
    "priority": "P0",
    "title": "Inventário repo, stack, dependências e rotas",
    "acceptance": "commit/branch e mapa de módulos, builds/testes reproduzíveis, nenhuma alteração destrutiva",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:43",
    "action": "Inventariar árvore, versões, rotas e comandos por release; automatizar diff de dependências. Papel proposto: Engenharia de software. Aceite: Build reproduzível, inventário e revisão do commit publicado."
  },
  {
    "id": "GOV-02",
    "priority": "P0",
    "title": "Governança de fontes, hierarquia, aprovação",
    "acceptance": "política/site vigente > original aplicável > OEM compatível > índice > hipótese; conflitos bloqueados",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:44",
    "action": "Exigir referência aplicável e mostrar pendência quando houver conflito; definir precedência com curadoria. Papel proposto: Curador e segurança. Aceite: Conflito entre fonte local e OEM termina em revisão; sem alternativa automática."
  },
  {
    "id": "GOV-03",
    "priority": "P0",
    "title": "Registro de versão e vigência",
    "acceptance": "Dxxx, SOP, revisão/data, arquivo/hash, status, aplicabilidade, aprovador, validade; arquivado não é vigente",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:45",
    "action": "Vincular revisão/data/hash ao tag, aprovador, validade e documento substituto. Papel proposto: Engenharia local. Aceite: Revogação retira fonte da consulta operacional e preserva histórico."
  },
  {
    "id": "GOV-04",
    "priority": "P0",
    "title": "Isolamento e confidencialidade",
    "acceptance": "verificação de bundle, public/, CDN, repo, logs, cache e exportação: nenhum acervo interno/segredo sem autorização",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:46",
    "action": "Auditar pacote, headers CDN, downloads, filas e armazenamento privado; impedir exportação por perfil. Papel proposto: TI e segurança. Aceite: Inspeção de artefatos e teste de acesso negado por recurso."
  },
  {
    "id": "GOV-05",
    "priority": "P0",
    "title": "Papéis e mínimo privilégio",
    "acceptance": "autorização server-side por site/ativo/registro e mídia; OPS, RME habilitado, planner, supervisor, curador, aprovador técnico/segurança, admin; admin não habilita operação",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:47",
    "action": "Migrar diário legado para concessões por site/família/tag e função; integrar IAM somente aprovado. Papel proposto: TI e segurança. Aceite: IDOR, expiração, revogação, papéis e anexos isolados."
  },
  {
    "id": "GOV-06",
    "priority": "P0",
    "title": "Aprovação humana e risco",
    "acceptance": "conteúdo crítico não liberado por IA, checkbox ou treinamento; LOTO/EPI/PTW/HRO e regras locais vinculados",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:48",
    "action": "Manter trava de risco no guia e bloquear aprovação por treino, IA ou formulário; homologar perfis por tarefa. Papel proposto: Segurança e RME. Aceite: Todos os fluxos críticos testados, sem liberação automática."
  },
  {
    "id": "GOV-07",
    "priority": "P0",
    "title": "Proibição de controle de máquina",
    "acceptance": "sem write PLC/HMI/atuadores, bypass, força de saída ou reset remoto; teste negativo",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:49",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "GOV-08",
    "priority": "P0",
    "title": "Auditoria append-only",
    "acceptance": "ator, timestamp, ação, entidade, versões, motivo; auditoria não editável pelo cliente",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:50",
    "action": "Ampliar eventos append-only do Mentor aos demais registros e operações. Papel proposto: TI. Aceite: Ator, versão, motivo, horário e entidade; cliente não edita auditoria."
  },
  {
    "id": "GOV-09",
    "priority": "P0",
    "title": "Fluxo de revisão",
    "acceptance": "rascunho → revisão técnica/segurança → aprovado → publicado → substituído/retirado; revogar em cache e busca",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:51",
    "action": "Unificar revisão, aprovação técnica/segurança, publicação e revogação de versões. Papel proposto: Curadoria e segurança. Aceite: Revogação refletida na busca e cache; trilha de versões preservada."
  },
  {
    "id": "GOV-10",
    "priority": "P0",
    "title": "Direitos e retenção",
    "acceptance": "acesso/autorização/licença/redação/retention em cada fonte/mídia; expiração e exclusão autorizada, sem publicação",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:52",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "GOV-11",
    "priority": "P0",
    "title": "Emergência e escalonamento",
    "acceptance": "aviso de risco, bloqueio da orientação e encaminhamento aos canais aprovados; não inventar contatos ou normas vigentes",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:53",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "GOV-12",
    "priority": "P1",
    "title": "Documentação e handoff",
    "acceptance": "registro de decisões, lacunas, responsáveis, checkpoints, rollback, relatórios e cobertura",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:54",
    "action": "Atualizar matriz, handoff, decisões e rollback na entrega; designar responsável autorizado. Papel proposto: Engenharia de software. Aceite: Relatório, critérios, testes, versão e recuperação documentados."
  },
  {
    "id": "DAT-01",
    "priority": "P0",
    "title": "Ingestão idempotente de originais",
    "acceptance": "ZIP/hash imutável, checar 126 docs e 1668 chunks, duplicatas preservam vínculos; discrepância explicada",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:55",
    "action": "Reconciliar originais e deduplicação pelos hashes, preservar relações e explicar contagens. Papel proposto: Curadoria. Aceite: Reexecução idempotente sem perder documentos/chunks."
  },
  {
    "id": "DAT-02",
    "priority": "P0",
    "title": "Parsing DOCX/TXT/MD/PDF/OCR",
    "acceptance": "recuperar seção/passo/página, valores/unidades/avisos e relações; OCR ilegível não cria parâmetro",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:56",
    "action": "Validar seção/página/valores e OCR por amostra de originais, quarentenar baixa legibilidade. Papel proposto: Curadoria. Aceite: Comparação visual de trechos com o original, sem parâmetros inferidos."
  },
  {
    "id": "DAT-03",
    "priority": "P1",
    "title": "Importação dos dois catálogos de falhas",
    "acceptance": "F-001..057 e POD-F001..089 rastreáveis, crosswalk sem perda ou sobrescrita",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:57",
    "action": "Construir crosswalk entre F e POD-F mantendo IDs e referências separados. Papel proposto: Curadoria. Aceite: Contagens e links sem sobrescrita."
  },
  {
    "id": "DAT-04",
    "priority": "P0",
    "title": "Importação de rotinas",
    "acceptance": "R-001..035 e POD-C001..075 preservados; propostas sem execute; conflito de periodicidades sinalizado",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:58",
    "action": "Reconciliar R e POD-C; aprovação por tag para periodicidade e tarefa. Papel proposto: Planner e RME. Aceite: Conflito marcado e proposta sem autorização."
  },
  {
    "id": "DAT-05",
    "priority": "P1",
    "title": "Ingestão ativos e componentes",
    "acceptance": "17 famílias/subsistemas e 15/23 candidatos; nenhum asset tag, PN, estoque ou firmware fabricado",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:59",
    "action": "Vincular famílias, tags/placas e componentes a unidades físicas, sem preencher ausências. Papel proposto: RME local. Aceite: IDs e relações validados com evidência de campo."
  },
  {
    "id": "DAT-06",
    "priority": "P1",
    "title": "Importação multimídia 02",
    "acceptance": "143 registros complementares, 31 trilhas, 67 fontes/19 vídeos, 32 fotos, 13 lacunas; confirmar ZIP e relações por ID",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:60",
    "action": "Reconciliar manifestos de mídia complementar com ZIP, IDs, trilhas e direitos. Papel proposto: Curadoria. Aceite: Verificar cada vínculo e mídia autorizada."
  },
  {
    "id": "DAT-07",
    "priority": "P0",
    "title": "Importação manual do PDF Titan",
    "acceptance": "F.265-G, página, edição, escopo série/configuração e acesso; divergência AMZ bloqueada",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:61",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "DAT-08",
    "priority": "P1",
    "title": "Fontes e pesquisa documental",
    "acceptance": "registro de URLs, idioma, tipo, data, licença, validade, escopo e pesquisas sem resultado; fórum não é instrução",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:62",
    "action": "Catalogar OEM por variante, data, licença, idioma, escopo; registrar buscas negativas. Papel proposto: Curadoria. Aceite: Fontes recuperáveis e classificação; fóruns não operacionais."
  },
  {
    "id": "DAT-09",
    "priority": "P1",
    "title": "Esquema relacional versionado",
    "acceptance": "asset/family/component/document/revision/chunk/media/alarm/checklist/incident/shift/approval/evidence/OS com FKs e migração testada",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:63",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "DAT-10",
    "priority": "P0",
    "title": "Validação de importações",
    "acceptance": "schema, IDs únicos, refs existentes, hashes, fontes e enum; quarentena de inválidos; relatório sem apagar",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:64",
    "action": "Estender validação de esquema/hash/ref/enum e quarentena não destrutiva. Papel proposto: Engenharia de dados. Aceite: Fixtures inválidas preservadas e relatadas; importação válida idempotente."
  },
  {
    "id": "DAT-11",
    "priority": "P1",
    "title": "Diretórios e contratos de dados",
    "acceptance": "estrutura 00–16 e entregáveis do §7 ou equivalentes mapeados; API/esquema versionados",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:65",
    "action": "Documentar equivalência dos diretórios 00–16, contratos e versão de API. Papel proposto: Engenharia de software. Aceite: Mapa completo e contrato validado em CI."
  },
  {
    "id": "DAT-12",
    "priority": "P1",
    "title": "Conhecimento estático vs dinâmico",
    "acceptance": "documento fonte imutável; observações em registro separado; atualização por revisão",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:66",
    "action": "Separar originais imutáveis, ocorrências e revisões; promover só por fluxo aprovado. Papel proposto: Curadoria e TI. Aceite: Relato novo não modifica hash ou versão fonte."
  },
  {
    "id": "AST-01",
    "priority": "P1",
    "title": "Cadastro/ficha de ativo",
    "acceptance": "família, modelo/variante, tag, firmware, fotos, componentes, risco, manual, PM, histórico e visibilidade",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:67",
    "action": "Preencher ficha por tag, firmware, risco e plano após coleta autorizada. Papel proposto: RME local. Aceite: Uma unidade física vinculada e validada por família prioritária."
  },
  {
    "id": "AST-02",
    "priority": "P1",
    "title": "Identificação via QR e busca manual",
    "acceptance": "câmera opcional, QR desconhecido não inventa ativo; seleção manual/confirmar unidade",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:68",
    "action": "Usar scanner com seleção/confirmar cadastro; testar leitura QR real com tag cadastrada. Papel proposto: RME local. Aceite: QR conhecido e desconhecido, câmera negada e fallback em Android."
  },
  {
    "id": "AST-03",
    "priority": "P1",
    "title": "Dossiê das 6 máquinas POD",
    "acceptance": "função, fluxo conceitual, módulos, sintomas, alarmes, qualidade, procedimentos, fotos e lacunas de cada",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:69",
    "action": "Associar fotos autorizadas, módulos, alarmes e lacunas às seis fichas. Papel proposto: RME e curadoria. Aceite: Dossiê revisado para cada modelo instalado."
  },
  {
    "id": "AST-04",
    "priority": "P2",
    "title": "Subsistemas de apoio",
    "acceptance": "fichas de Robatech, ESTA, NBD, Stacker, Destacker, Book Sorter, Shuttleworth, Gebhardt, Águia, Hunkeler, Building, HP, SEW e painel",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:70",
    "action": "Conferir modelos, placas e documentação das famílias auxiliares. Papel proposto: RME local. Aceite: Identidade física e escopo documental confirmados."
  },
  {
    "id": "AST-05",
    "priority": "P2",
    "title": "Grafo de processo",
    "acceptance": "relações entrada/saída verificadas no campo; distinguir diagrama genérico e mapa instalado",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:71",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "AST-06",
    "priority": "P1",
    "title": "Taxonomia de componentes",
    "acceptance": "mecânica (correias, polias, correntes, eixos, rolamentos, fresa/lâmina/listelo, etc.), elétrica, automação, pneumo/hidráulica; fonte/modelo",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:72",
    "action": "Normalizar taxonomia e referências cruzadas por componente e variante. Papel proposto: RME e curadoria. Aceite: Pesquisa e navegação com fonte aplicável."
  },
  {
    "id": "VIS-01",
    "priority": "P1",
    "title": "Biblioteca visual pesquisável",
    "acceptance": "foto original, diagrama, vista explodida, tela HMI, catálogo, ícone/desconhecido; filtros ativo/documento/componente",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:73",
    "action": "Classificar cada imagem por tipo, localização, ativo, documento e licença. Papel proposto: Curadoria visual. Aceite: Filtros e rastreabilidade por mídia verificados."
  },
  {
    "id": "VIS-02",
    "priority": "P0",
    "title": "Integridade e privacidade de mídia",
    "acceptance": "1146 hashes únicos/1706 ocorrências/1940 âncoras recomputados; ligações por versão, acesso e licença",
    "status": "PASS",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:74",
    "action": "Preservar e repetir a verificação quando o código de busca ou ingestão mudar."
  },
  {
    "id": "VIS-03",
    "priority": "P2",
    "title": "Curadoria visual em lotes",
    "acceptance": "dedup exata/aproximada, classificação, OCR, descrição, identificação validada/confiança; diferenciar inventariada de examinada",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:75",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "VIS-04",
    "priority": "P1",
    "title": "Visualizador de imagem",
    "acceptance": "zoom/legenda/passo/página, origem e versão; imagem ausente/ilegível declara lacuna",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:76",
    "action": "Exibir origem, seção/página, legibilidade e estado ausente no visualizador. Papel proposto: Curadoria visual e UX. Aceite: Zoom e legenda por mídia, ausência explicada."
  },
  {
    "id": "VIS-05",
    "priority": "P2",
    "title": "Anotações derivadas",
    "acceptance": "setas, contornos e labels em camada reversível; nunca alterar bytes originais nem inventar componentes",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:77",
    "action": "Anotações em camada derivada versionada e revisável. Papel proposto: Curadoria visual. Aceite: Comparar hash do original antes e depois; nenhuma posição inventada."
  },
  {
    "id": "VIS-06",
    "priority": "P1",
    "title": "Biblioteca audiovisual",
    "acceptance": "trilhas e vídeos por modelo/variante; link oficial e licença, legendas quando disponíveis; erro/offline/fallback de link; sem autoplay",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:78",
    "action": "Indexar vídeos por modelo, legenda, licença e alternativa textual offline. Papel proposto: Curadoria. Aceite: Vídeo sem autoplay; erro/offline e link de alternativa."
  },
  {
    "id": "VIS-07",
    "priority": "P2",
    "title": "Evidência multimodal/OCR",
    "acceptance": "foto autorizada e redigida, confirmar OCR e identidade manualmente; confiança e pendência; sem solução automática",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:79",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "PRT-01",
    "priority": "P1",
    "title": "Catálogo de peças",
    "acceptance": "PN/OEM, modelo, material/dimensões/especificação, foto, função, desgaste, estoque se autorizado, fonte de aquisição e documento",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:80",
    "action": "Coletar PN e catálogo OEM por variante, validar compatibilidade e fonte. Papel proposto: Almoxarifado e RME. Aceite: Peça identificável sem inferir estoque, medida ou compatibilidade."
  },
  {
    "id": "PRT-02",
    "priority": "P0",
    "title": "Compatibilidade de peças",
    "acceptance": "equivalência só se validada; PN desconhecido nulo; não sugerir substituição por semelhança visual",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:81",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "PRT-03",
    "priority": "P1",
    "title": "Consumo vinculado",
    "acceptance": "quantidade/unidade, peça, incidente/OS, autor, evidência, confirmação; sem estoque fictício",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:82",
    "action": "Vincular consumo de peça, unidade/quantidade e evidência à OS/ocorrência. Papel proposto: Almoxarifado e TI. Aceite: Transação auditada, sem estoque inventado."
  },
  {
    "id": "ELC-01",
    "priority": "P2",
    "title": "Electrical Intelligence",
    "acceptance": "dossiê de painéis: alimentação, fontes, disjuntores, relés, contatores, I/O, drives, motores, redes, comando/potência/safety, símbolos e fonte",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:83",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "ELC-02",
    "priority": "P0",
    "title": "Diagramas",
    "acceptance": "separar didático de específico instalado; registrar revisão/variante; não inventar esquema, pinagem ou tensão",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:84",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "ELC-03",
    "priority": "P2",
    "title": "Sensores e automação",
    "acceptance": "tipos fotoelétrico, retrorreflexivo, barreira, laser, indutivo, capacitivo, ultrasônico, magnético, pressão/temperatura/posição, encoder, QR, segurança; PNP/NPN, NA/NF, IO-Link, teach-in, Light/Dark-ON como conceitos com fonte",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:85",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "ELC-04",
    "priority": "P2",
    "title": "Biblioteca transportadores Águia",
    "acceptance": "zona, presença/acúmulo, rolete/motor, correia/O-ring/Poly-V, curva, transferências, pneumática/comunicação; diagnóstico por sintomas sem presumir instalação",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:86",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "ELC-05",
    "priority": "P0",
    "title": "Diagnóstico elétrico restrito",
    "acceptance": "ausência de esquemas/qualificação/autorização impede orientação de intervenção; educação em circuito genérico não é procedimento",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:87",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "RAG-01",
    "priority": "P1",
    "title": "Busca lexical local",
    "acceptance": "FTS5 ou equivalente; termos, acentos, aliases, IDs, SOP/VSOP, modelo, código, PN, componente, sintoma e idioma",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:88",
    "action": "Testar aliases, idiomas, código, PN, acentos e recuperação exata. Papel proposto: Engenharia de dados. Aceite: Corpus de consultas com resultados e falsos positivos medidos."
  },
  {
    "id": "RAG-02",
    "priority": "P0",
    "title": "Recuperação filtrada",
    "acceptance": "modelo/variante/firmware/vigência/acesso antes de ranking; arquivados históricos separados",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:89",
    "action": "Filtrar família e estado documental antes de ranking; ampliar tag/variante/firmware e acesso. Papel proposto: TI e curadoria. Aceite: Testes com documentos revogados e de variantes incompatíveis."
  },
  {
    "id": "RAG-03",
    "priority": "P1",
    "title": "Resultados explicáveis",
    "acceptance": "snippets, fonte, seção/passo/localizadores, revisão/data, links ao original, imagens e segurança do mesmo doc",
    "status": "PASS",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:90",
    "action": "Preservar e repetir a verificação quando o código de busca ou ingestão mudar."
  },
  {
    "id": "RAG-04",
    "priority": "P2",
    "title": "Busca semântica/híbrida",
    "acceptance": "embeddings e reranking opcionais autorizados, separar metadados por modelo, avaliar vs lexical; não afirmar se ausente",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:91",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "RAG-05",
    "priority": "P2",
    "title": "Knowledge Graph",
    "acceptance": "equipamento→modelo→subsistema→componente→PN→mídia→sintoma→alarme→hipótese→causa→procedimento→segurança→validação→ocorrência; IDs/versões",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:92",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "RAG-06",
    "priority": "P0",
    "title": "Resposta IA estruturada",
    "acceptance": "identidade, evidência, hipótese, procedimento aplicável, segurança, verificação, escalonamento, referências, lacunas; citações resolvíveis",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:93",
    "action": "Mostrar poucas hipóteses e uma fonte por vez no guia; ampliar citações completas após integração autorizada. Papel proposto: Curadoria e engenharia. Aceite: Identidade, evidência, hipótese, escopo, lacuna e escalada rastreáveis."
  },
  {
    "id": "RAG-07",
    "priority": "P0",
    "title": "Abstenção e conflitos",
    "acceptance": "código desconhecido, fonte ilegível, revisão revogada, modelo ambíguo, fórum, conflito ou tentativa de bypass: não gerar passos alternativos",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:94",
    "action": "Abster no risco, fonte ausente ou alarme sem correspondência; testar conflitos e adulterações. Papel proposto: Segurança e engenharia. Aceite: Fluxos terminam em escalada e não produzem instruções inventadas."
  },
  {
    "id": "RAG-08",
    "priority": "P1",
    "title": "Avaliação de recuperação",
    "acceptance": "dataset esperado/revisado, Recall@5 e precisão de citação medidos; 100% citações corretas em casos suportados, zero confusão/instrução crítica sem base nos testes",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:95",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "RAG-09",
    "priority": "P2",
    "title": "Multimodal e caso semelhante",
    "acceptance": "imagem/OCR/legenda e ocorrências aprovadas recuperáveis com acesso e revisão; não confirmar causa por similaridade",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:96",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "DIA-01",
    "priority": "P1",
    "title": "Diário de falhas",
    "acceptance": "campos de sintoma, condição, alarme literal/HMI original/tradução, fabricante/modelo, componente, hipóteses, evidências, fontes, riscos, escalonamento e validação",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:97",
    "action": "Registro por cliques de sintoma, risco e situação; ampliar HMI, componente e autoria validada. Papel proposto: RME e TI. Aceite: Persistência e auditoria por tag, código e fonte."
  },
  {
    "id": "DIA-02",
    "priority": "P0",
    "title": "Classes de evidência",
    "acceptance": "OEM, VSOP, plausível, ocorrência, recorrência histórica, solução revisada; não converter candidato em fato",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:98",
    "action": "Separar relato, hipótese, fonte e validação humana com revisão por evidência. Papel proposto: Curadoria. Aceite: Rótulos independentes, candidatos nunca tratados como fatos."
  },
  {
    "id": "DIA-03",
    "priority": "P1",
    "title": "Árvores de diagnóstico",
    "acceptance": "sintoma→ativo→condição→evidência→hipóteses→verificação documentada→procedimento→validação/escalada; ramos faltantes terminam em escalada",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:99",
    "action": "Guia por família, risco, sintoma, referência e registro; homologar árvores e critérios por modelo. Papel proposto: RME e segurança. Aceite: Ramos desconhecidos e risco escalam; testes de fonte e validação."
  },
  {
    "id": "DIA-04",
    "priority": "P0",
    "title": "Catálogo de alarmes",
    "acceptance": "código literal por variante/firmware, mensagem, descrição e fonte; KOMFI E22/E26 não confirmados e Canon JAM 010E só no contexto documentado; POD-Fxxx não é HMI",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:100",
    "action": "Preservar pontuação e literal do alarme; obter variantes/firmware e tabela OEM. Papel proposto: RME e curadoria. Aceite: Testar códigos próximos e desconhecidos; POD-F não vira HMI."
  },
  {
    "id": "DIA-05",
    "priority": "P2",
    "title": "RCA e classificação",
    "acceptance": "5 Porquês, FMEA, Ishikawa e hipóteses descartadas; sem probabilidade numérica/recorrência sem histórico",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:101",
    "action": "Registrar hipóteses descartadas e sessão RCA supervisionada (5 porquês/FMEA/Ishikawa). Papel proposto: Engenharia de confiabilidade. Aceite: Revisão humana e causas separadas de hipóteses."
  },
  {
    "id": "DIA-06",
    "priority": "P1",
    "title": "Defeitos de qualidade",
    "acceptance": "amostra, lado, lote anonimizado, material, mudança de job, configuração observada, critério aprovado, conclusão",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:102",
    "action": "Adicionar seleção de defeito, contexto/lote redigido e evidência vinculada. Papel proposto: Qualidade e RME. Aceite: Critério de aceite aprovado por produto e variante."
  },
  {
    "id": "OPS-01",
    "priority": "P1",
    "title": "Login/seleção turno",
    "acceptance": "sessão aprovada/perfil, equipe Vermelha/Azul, turno, ativos, data; sem assumir que cor = horário",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:103",
    "action": "Preservar escolha BLUE/RED e distinguir perfil/autenticação; validar escala oficial. Papel proposto: TI e liderança. Aceite: Turno não autentica, períodos e papéis aprovados."
  },
  {
    "id": "OPS-02",
    "priority": "P0",
    "title": "Escala Marshall configurável",
    "acceptance": "ciclo 3 trabalha/3 folga/2 trabalha/2 folga, âncora, offset, cobertura/troca/exceções/feriados, vigência; não ativar sem confirmação",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:104",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "OPS-03",
    "priority": "P0",
    "title": "Horários e timezone",
    "acceptance": "18–05 cruza meia-noite; 06–06 ambíguo bloqueado; data operacional início local, UTC + timezone aprovado (America/Sao_Paulo candidato); teste virada mês/dia",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:105",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "OPS-04",
    "priority": "P1",
    "title": "Home do turno",
    "acceptance": "último handover publicado, bloqueios, NOK, OS, PMs, peças, atividades, última amostra e sync; sem inventar turno anterior",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:106",
    "action": "Início guiado por objetivo; integrar último handover autorizado, pendências e sync. Papel proposto: Liderança e TI. Aceite: Dashboard sem inventar status, OS, horário ou turno anterior."
  },
  {
    "id": "OPS-05",
    "priority": "P0",
    "title": "Scheduler PM",
    "acceptance": "diário, turno, semanal, 01/04/12/24/26/52W; 04W=28 dias, mês civil distinto; vencimento/contador/aprovação sem duplicação",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:107",
    "action": "Reutilizar calendário de propostas e integrar planos/contadores aprovados. Papel proposto: Planner. Aceite: Testar intervalos e deduplicação; sem executar proposta."
  },
  {
    "id": "OPS-06",
    "priority": "P1",
    "title": "Checklist inicial e ronda",
    "acceptance": "pendências, alarmes, observação de sensores, correias/roletes, painel externo, 5S/Tool Control, OS e ativos indisponíveis",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:108",
    "action": "Ronda de perguntas sequenciais; validar itens oficiais, Tool Control, 5S e ativos indisponíveis. Papel proposto: RME e segurança. Aceite: Desvio ou dúvida não autoriza partida, perguntas rastreáveis."
  },
  {
    "id": "OPS-07",
    "priority": "P1",
    "title": "Preventivas por grupo",
    "acceptance": "templates por ativo, versão, tarefa, frequência, fonte passo/APM, critério, papel, segurança, evidência, histórico",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:109",
    "action": "Consultar rotina proposta por ativo; aprovar templates, frequência, competência e critério. Papel proposto: Planner e segurança. Aceite: Vincular fonte e passos vigentes por unidade."
  },
  {
    "id": "OPS-08",
    "priority": "P0",
    "title": "Estados de tarefa",
    "acceptance": "não iniciado/não verificado, em andamento, OK, NOK, N/A, bloqueado, encaminhado, aguardando revisão, concluído validado; harmonizar enums SQL/JSON com migração",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:110",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "OPS-09",
    "priority": "P0",
    "title": "Validação de cada resposta",
    "acceptance": "N/A motivo, NOK evidência ou alternativa autorizada; críticos sem evidência/autorização não OK; sem copiar respostas do turno anterior",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:111",
    "action": "Bloquear avanço sem resposta; após desvio só registrar conhecimento existente; adicionar N/A motivado conforme rotina aprovada. Papel proposto: Segurança e RME. Aceite: Validar cada resposta, ausência e evidência alternativa."
  },
  {
    "id": "OPS-10",
    "priority": "P0",
    "title": "NOK cria/vincula incidente",
    "acceptance": "vínculo transacional e sem duplicata; fechar checklist não fecha pendência/OS",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:112",
    "action": "Salvar desvio no mesmo registro; integrar incidente/OS transacional com deduplicação. Papel proposto: TI e RME. Aceite: Reenvio idempotente não fecha pendência nem duplica incidente."
  },
  {
    "id": "OPS-11",
    "priority": "P1",
    "title": "Ocorrência e histórico",
    "acceptance": "ativo, componente, turno, sintoma, código, lote redigido, severidade/impacto, fotos, OS, hipótese/causa, ações, partes, validação e aprovador",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:113",
    "action": "Registrar ocorrência/serviço, identidade, risco, status, código, evidência; ampliar vínculo OS, impacto e revisão. Papel proposto: TI e RME. Aceite: Persistência local e fila autorizada; aprovação e histórico."
  },
  {
    "id": "OPS-12",
    "priority": "P0",
    "title": "Máquina de estados de incidente",
    "acceptance": "aberta→triagem→bloqueada/intervenção autorizada→teste→monitoramento→encerrada; transições auditadas, IA não encerra",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:114",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "OPS-13",
    "priority": "P0",
    "title": "Handover publicado",
    "acceptance": "snapshot imutável, autor/supervisor, pendências, paradas, OS, tarefas, peças/riscos, próximos donos; adendos sem editar passado",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:115",
    "action": "Usar curadoria de handover existente; ampliar snapshot de pendências/OS/peças e adendos. Papel proposto: Liderança e TI. Aceite: Registro publicado imutável e revisado."
  },
  {
    "id": "OPS-14",
    "priority": "P1",
    "title": "Recebimento de turno",
    "acceptance": "selecionar último publicado anterior/relacionado, não simplesmente outra cor; aceite/leitura, ausência e sobreposição explícitas",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:116",
    "action": "Vincular recebimento a handover específico e período aprovado. Papel proposto: Liderança e TI. Aceite: Ausência explicitada, aceite sem resolução implícita."
  },
  {
    "id": "OPS-15",
    "priority": "P1",
    "title": "Busca histórica",
    "acceptance": "casos por datas/site/turno/equipe/ativo/classe/alarme/causa, filtros, timeline e referências",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:117",
    "action": "Integrar busca histórica com filtros de período real, origem, classe, tag e causa verificada. Papel proposto: TI e confiabilidade. Aceite: Resultados reconciliados com eventos e acesso."
  },
  {
    "id": "OPS-16",
    "priority": "P0",
    "title": "Aprendizado supervisionado",
    "acceptance": "relato→evidência→análise→resultado→revisão→caso aprovado; relato nunca reescreve VSOP",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:118",
    "action": "Capturar relatos como candidatos, encaminhar revisão técnica e segurança. Papel proposto: Curadoria. Aceite: Caso aprovado separado do VSOP, sem aprendizado automático de procedimento."
  },
  {
    "id": "OPS-17",
    "priority": "P1",
    "title": "Registros de serviços/peças/OS",
    "acceptance": "registrar trabalho autorizado, ferramenta, qualidade/funcionamento, partes e OS externa; sem duplicar CMMS",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:119",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TRN-01",
    "priority": "P1",
    "title": "Training Academy",
    "acceptance": "12 níveis: fundamentos, componentes, mecânica, elétrica, pneumática, sensores, automação, diagramas, POD, transporte, diagnóstico e RCA",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:120",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TRN-02",
    "priority": "P1",
    "title": "Trilhas didáticas multimídia",
    "acceptance": "31 trilhas TR02 por família, perguntas, evidência, escalonamento, fonte, foto, vídeo/alternativa textual",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:121",
    "action": "Dividir trilhas existentes em fundamento, observação segura, escalonamento e avaliação; revisar fontes e mídia. Papel proposto: Instrutor RME. Aceite: 31 trilhas e alternativa acessível; fonte e variante validadas."
  },
  {
    "id": "TRN-03",
    "priority": "P1",
    "title": "Manual autodidata e glossário",
    "acceptance": "PT/EN/IT mínimo proposto, termos OEM preservados, exemplos didáticos, estudos aprovados e referências",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:122",
    "action": "Criar glossário contextual PT/EN/IT a partir de fontes OEM autorizadas. Papel proposto: Instrutor e curadoria. Aceite: Termos vinculados a contexto, exemplos e fonte."
  },
  {
    "id": "TRN-04",
    "priority": "P2",
    "title": "Avaliações e simulador",
    "acceptance": "quizzes com explicações/citações e progressão; cenário sintético claramente rotulado; não controlar equipamento",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:123",
    "action": "Ampliar avaliação guiada com perguntas específicas, feedback e progresso validado. Papel proposto: Instrutor. Aceite: Quizzes citados e simulação claramente sintética."
  },
  {
    "id": "TRN-05",
    "priority": "P0",
    "title": "Limite da formação",
    "acceptance": "não emitir habilitação/autorizar intervenção ao terminar cursos; exibir requisitos de perfil",
    "status": "PASS",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:124",
    "action": "Preservar o limite; repetir teste ao modificar treinamento. Não comprova habilitação real."
  },
  {
    "id": "KPI-01",
    "priority": "P1",
    "title": "Relatórios diário, semanal e mensal",
    "acceptance": "período operacional, cobertura e filtros por equipe/turno/ativo/classe; pendências, PM, NOK, qualidade, partes, OS",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:125",
    "action": "Calcular relatórios por período aprovado e cobertura; separar fontes não sincronizadas. Papel proposto: Confiabilidade e liderança. Aceite: Reconciliação com registros reais, nenhum indicador presumido."
  },
  {
    "id": "KPI-02",
    "priority": "P0",
    "title": "PM Compliance",
    "acceptance": "PM aprovadas no prazo ÷ programadas elegíveis; denominador, fonte, janela e regra explícitos",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:126",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "KPI-03",
    "priority": "P1",
    "title": "Checklist Compliance / NOK rate",
    "acceptance": "aplicáveis concluídos OK/NOK ÷ planejados aplicáveis; NOK ÷ respostas válidas, N/A/bloqueados separados",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:127",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "KPI-04",
    "priority": "P0",
    "title": "MTTR / Downtime",
    "acceptance": "definição local aprovada, reparos encerrados válidos; downtime une intervalos sobrepostos por ativo; não confundir com tempo de inspeção",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:128",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "KPI-05",
    "priority": "P0",
    "title": "MTBF",
    "acceptance": "horas efetivas observadas ÷ falhas qualificadas, sem dados mostrar indisponível",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:129",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "KPI-06",
    "priority": "P1",
    "title": "Repeat Failure",
    "acceptance": "incidentes independentes por ativo/classe em janela configurável aprovada, sem contar fotos/notas; causa validada separada",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:130",
    "action": "Contar incidente independente por ativo/classe e janela aprovada; deduplicar reenvios. Papel proposto: Confiabilidade. Aceite: Teste de múltiplas fotos/observações sem inflar contador."
  },
  {
    "id": "KPI-07",
    "priority": "P1",
    "title": "Indicadores adicionais",
    "acceptance": "consumo de peças, causas confirmadas/desconhecidas, falhas por componente/subsistema, backlog, cobertura handovers, qualidade/tempo de busca",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:131",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "KPI-08",
    "priority": "P0",
    "title": "Sem histórico fabricado",
    "acceptance": "gráficos vazios com explicação; fixtures marcadas e isoladas; baseline/periodicidade antes de afirmar ganho MTTR/MTBF",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:132",
    "action": "Manter ausência de histórico explícita e fixtures isoladas; auditar gráficos e fórmulas. Papel proposto: Confiabilidade. Aceite: Sem números operacionais sem fonte/período/denominador."
  },
  {
    "id": "TEC-01",
    "priority": "P1",
    "title": "PWA mobile-first/HTML",
    "acceptance": "navegação e rotas diretas, manifest, instalação e atualização autorizada, responsividade; estado sintético claramente marcado",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:133",
    "action": "Navegação de quatro destinos e links antigos; validar instalação, manifest e atualização em Android. Papel proposto: QA e TI. Aceite: Testes físicos e offline em aparelhos autorizados."
  },
  {
    "id": "TEC-02",
    "priority": "P0",
    "title": "Offline real e cache",
    "acceptance": "somente conteúdo autorizado, validade/revogação e última sync, busca local, estado offline sem simular IA online; teste avião/reconexão",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:134",
    "action": "Limitar cache autorizado; tratar revogação, expiração, inventário e última sync. Papel proposto: TI e segurança. Aceite: Avião/reconexão e revogação em dispositivo real."
  },
  {
    "id": "TEC-03",
    "priority": "P0",
    "title": "Fila de sync idempotente",
    "acceptance": "UUID, retries, outbox, conflito explícito por versão, sem perda/sobrescrita silenciosa, pendência visível",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:135",
    "action": "Reusar fila cifrada e UUID; implementar reconciliação de conflitos e retries observáveis. Papel proposto: TI. Aceite: Teste expiração, repetição, versão conflitante e falha de rede."
  },
  {
    "id": "TEC-04",
    "priority": "P0",
    "title": "Autenticação, sessão e API",
    "acceptance": "SSO/IAM corporativo apenas autorizado; expiração bloqueia ações, permissões servidor, testes de IDOR e isolamento entre papéis",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:136",
    "action": "Adotar provedor IAM autorizado; migrar diário para recurso e papel. Papel proposto: TI e segurança. Aceite: SSO, IDOR, revogação e sessão comprovados."
  },
  {
    "id": "TEC-05",
    "priority": "P0",
    "title": "Banco transacional e armazenamento privado",
    "acceptance": "PostgreSQL ou aprovado; IndexedDB/SQLite protótipo; objetos privados, criptografia/retenção e backup/restore testado",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:137",
    "action": "Avaliar banco e objetos corporativos; política de retenção, chave e backup/restore. Papel proposto: TI. Aceite: Teste de recuperação, integridade e acesso por recurso."
  },
  {
    "id": "TEC-06",
    "priority": "P1",
    "title": "Exportação local restrita",
    "acceptance": "prévia e confirmação, CSV/relatório conforme autorização, redigir campos sensíveis, trilha de exportação",
    "status": "FAIL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:138",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TEC-07",
    "priority": "P1",
    "title": "GitHub/CI",
    "acceptance": "build/lint/testes e checagem de segredos, branch de trabalho, documentação; sem material interno na distribuição",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:139",
    "action": "Build, testes, diff explícito, branch e CI; acrescentar gate de segredos e regressão browser na CI. Papel proposto: Engenharia de software. Aceite: Check de segurança e PWA antes de merge."
  },
  {
    "id": "TEC-08",
    "priority": "P1",
    "title": "Vercel/site privado",
    "acceptance": "apenas preview com dados sintéticos/públicos licenciados até aprovação; não pressupor privacidade por repo privado; rotas build e fallback PWA testados",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:140",
    "action": "Preservar preview sintético; validar acesso real somente no destino corporativo aprovado. Papel proposto: TI e segurança. Aceite: Teste rota, cache, controle de acesso e pacote."
  },
  {
    "id": "TEC-09",
    "priority": "P2",
    "title": "APK Android",
    "acceptance": "avaliar wrapper compatível (ex. Capacitor, escolha depende da stack), build debug testável, permissão câmera/armazenamento, offline, deep links; assinatura/distribuição só aprovada",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:141",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TEC-10",
    "priority": "P2",
    "title": "AWS Quick/Claude e plugin/IA",
    "acceptance": "documentar produto exato, conta, contrato, auth, escopo, API, região e custo; adaptador mock/feature flag; nenhum envio real de dados/credenciais sem aprovação",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:142",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TEC-11",
    "priority": "P3",
    "title": "CMMS",
    "acceptance": "importação/exportação manual autorizada primeiro, preview, dedup OS; API oficial e autorização como gate para integração",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:143",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TEC-12",
    "priority": "P3",
    "title": "Bookmarklet / scraping interno",
    "acceptance": "não injetar scripts/capturar sessões/ler dados ocultos; somente interface oficial após autorização de TI/segurança",
    "status": "N/A",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:144",
    "action": "Revisar se o escopo ou o mercado mudar."
  },
  {
    "id": "TEC-13",
    "priority": "P3",
    "title": "IoT e preditiva",
    "acceptance": "leitura apenas autorizada, validar origem/qualidade/histórico, nunca controlar PLC, não prever com dados insuficientes",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:145",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TEC-14",
    "priority": "P3",
    "title": "AR e visão avançada",
    "acceptance": "identificação auxiliar, revisão humana, não orientação de risco; feature flag/protótipo",
    "status": "BLOQUEADO",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:146",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "TEC-15",
    "priority": "P1",
    "title": "Monitoramento da aplicação",
    "acceptance": "logs redigidos, falhas de sync/busca, desempenho e alertas sem dados restritos; testes de backup e recuperação",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:147",
    "action": "Instrumentar logs redigidos, falhas e desempenho com retenção aprovada. Papel proposto: TI. Aceite: Alertas e recuperação testados, sem dados restritos."
  },
  {
    "id": "TEC-16",
    "priority": "P1",
    "title": "UX/UI e acessibilidade",
    "acceptance": "aplicar integralmente UX-01..70 do checklist 02; testar telas/estados, interfaces leigas, mobile/luvas",
    "status": "PARCIAL",
    "kind": "technical",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md:148",
    "action": "Guiar interações, quatro destinos, alvos grandes e movimento reduzido; homologar 70 critérios UX. Papel proposto: UX e QA. Aceite: Teste com técnicos, leitor de tela, luvas e dispositivos físicos."
  },
  {
    "id": "UX-01",
    "priority": "P1",
    "title": "Pesquisa de contexto: OPS, RME iniciante/experiente, planner, supervisor, curador e aprovador",
    "acceptance": "mapa de tarefas e dores por papel, conexão, dispositivo, luvas, acesso autorizado e necessidades; dados reais só se permitidos",
    "status": "BLOQUEADO",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:16",
    "action": "Agendar validação com participantes autorizados."
  },
  {
    "id": "UX-02",
    "priority": "P1",
    "title": "Jornadas enxutas: entrar→turno, buscar VSOP, scan→ficha, NOK→incidente, handover",
    "acceptance": "contar ações e identificar etapas removíveis; não eliminar aprovação ou segurança necessária",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:17",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-03",
    "priority": "P1",
    "title": "Performance e resiliência percebidas, lazy-load mídia, offline e erros de rede",
    "acceptance": "medir build, carregamento, busca e interação em rede limitada; relatório baseline vs atual e teste avião",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:18",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-04",
    "priority": "P1",
    "title": "Padrões familiares (Jakob): abas, voltar, busca, filtros, diálogos e scanner",
    "acceptance": "navegação consistente; teste real de localização sem instruções",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:19",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-05",
    "priority": "P1",
    "title": "Lei de Hick: disclosure progressivo, filtros avançados e defaults seguros",
    "acceptance": "tela inicial com ações principais; default nunca OK/aprovado/modelo presumido",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:20",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-06",
    "priority": "P1",
    "title": "Validar com usuários reais autorizados",
    "acceptance": "realizar tarefas com iniciantes e técnicos; se não houver participantes, BLOQUEADO e plano de teste, não inventar retorno",
    "status": "BLOQUEADO",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:21",
    "action": "Agendar validação com participantes autorizados."
  },
  {
    "id": "UX-07",
    "priority": "P1",
    "title": "Protótipo rápido de fluxos completos e estados",
    "acceptance": "wireframes/rotas clicáveis com dados sintéticos, validar antes de refatorar; botões sem implementação identificados como protótipo",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:22",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-08",
    "priority": "P1",
    "title": "Avaliação heurística de Nielsen",
    "acceptance": "verificar 10 heurísticas (status, mundo real, controle, consistência, prevenção, reconhecimento, flexibilidade, minimalismo, erros, ajuda) por tela, registrar achados",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:23",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-09",
    "priority": "P2",
    "title": "Iteração guiada por dados",
    "acceptance": "tempos/erros/feedback agregados permitidos; mapas de calor/gravações somente aprovados e redigidos; registrar baseline",
    "status": "BLOQUEADO",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:24",
    "action": "Agendar validação com participantes autorizados."
  },
  {
    "id": "UX-10",
    "priority": "P1",
    "title": "Primeiro uso e demonstração de valor",
    "acceptance": "tour/demo sintética opcional, sem cadastro desnecessário; dados internos exigem SSO/perfil antes de exibir",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:25",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-11",
    "priority": "P1",
    "title": "Hierarquia visual",
    "acceptance": "home destaca risco/bloqueios/pendências e ação primária, ficha evidencia ativo e validade; screenshot comparativa",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:26",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-12",
    "priority": "P1",
    "title": "Proximidade e alinhamento",
    "acceptance": "campos relacionados e metadados agrupados, grid alinhado em 320/375/390/768/1024 px",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:27",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-13",
    "priority": "P1",
    "title": "Agrupamento por tarefa",
    "acceptance": "checklist por categoria/máquina, diagnóstico por etapas, manual em seções; evitar memória de código",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:28",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-14",
    "priority": "P1",
    "title": "Reconhecimento",
    "acceptance": "nomes de ativos/VSOP visíveis, glossário, chips de filtro, identificação visual; não depender de memorizar Dxxx",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:29",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-15",
    "priority": "P1",
    "title": "Acesso em até 3 toques (meta)",
    "acceptance": "home→buscar/scan, checklist, incidente/pendências em até 3 ações; documentar exceções de segurança/autenticação",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:30",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-16",
    "priority": "P1",
    "title": "Voltar previsível",
    "acceptance": "navegar voltar, gesto, histórico browser/Android; manter filtro e rascunho; raiz clara",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:31",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-17",
    "priority": "P1",
    "title": "URLs e breadcrumbs de hierarquia",
    "acceptance": "rotas recuperáveis, deep link respeita RBAC; sem tag/serial sensível na URL pública; breadcrumbs em hierarquia profunda",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:32",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-18",
    "priority": "P1",
    "title": "Vazio informativo",
    "acceptance": "sem turno publicado/sem dados KPI/sem fonte/sem resultado/sem fotos: motivo+próxima ação, não inventar conteúdo",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:33",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-19",
    "priority": "P1",
    "title": "Busca, filtros e ordenação",
    "acceptance": "ativo, família, versão, documento, código, componente, tipo, data, aprovação; persistir filtro visível, limpar facilmente",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:34",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-20",
    "priority": "P1",
    "title": "Onboarding 2–3 telas no máximo",
    "acceptance": "opcional e pulável para demo; câmera/permissões no contexto e fallback manual; não pular segurança",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:35",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-21",
    "priority": "P0",
    "title": "Feedback imediato",
    "acceptance": "estados processando, salvo local, sincronizado, pendente, bloqueado, falha; teste atraso e retry sem falso sucesso",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:36",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-22",
    "priority": "P1",
    "title": "Lei de Fitts",
    "acceptance": "alvos grandes, primárias acessíveis, testadas com uma mão e luvas quando permitido",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:37",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-23",
    "priority": "P0",
    "title": "Prevenção de erros",
    "acceptance": "validação de ativo/modelo, N/A motivo, NOK evidência, formatos flexíveis sem relaxar código literal, prevenção de duplicata",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:38",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-24",
    "priority": "P0",
    "title": "Cancelar/voltar/desfazer/refazer",
    "acceptance": "rascunho reversível, undo quando seguro; publicar/registro auditado só via adendo, não exclusão oculta",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:39",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-25",
    "priority": "P0",
    "title": "Confirmação de ações destrutivas/críticas",
    "acceptance": "excluir rascunho/publicar handover/revogar/alterar registro requer confirmação contextual, consequências e permissão",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:40",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-26",
    "priority": "P1",
    "title": "Validação no blur",
    "acceptance": "avisos após saída de campo/submissão, acessíveis; não interromper digitação; exceção para feedback de limite claro",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:41",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-27",
    "priority": "P1",
    "title": "Limites visíveis",
    "acceptance": "formatos, contador de texto, tamanho/tipo de foto, hora, unidade; mensagens antes da rejeição",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:42",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-28",
    "priority": "P1",
    "title": "Microcopy orientada à ação",
    "acceptance": "“Salvar rascunho”, “Registrar NOK”, “Publicar passagem de turno”, “Abrir VSOP”; não usar OK genérico como ação de salvar",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:43",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-29",
    "priority": "P0",
    "title": "Erros acionáveis",
    "acceptance": "erro identifica campo/causa e próxima ação; exemplo “Modelo não confirmado — selecionar ativo”; preservar dados digitados",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:44",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-30",
    "priority": "P0",
    "title": "Sem dark patterns",
    "acceptance": "saídas claras, permissões opcionais dispensáveis, nenhuma escolha manipulada, não confundir aceitar aviso com autorização",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:45",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-31",
    "priority": "P1",
    "title": "Sistema consistente",
    "acceptance": "mesmos componentes e estados em todas as rotas, desktop/PWA/APK; regressão visual",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:46",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-32",
    "priority": "P1",
    "title": "Grid de 4/8 px",
    "acceptance": "escala de spacing tokenizada (ex. 4,8,12,16,24,32), exceções justificadas",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:47",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-33",
    "priority": "P1",
    "title": "Respiro",
    "acceptance": "espaçamento entre seções, ações críticas isoladas, sem poluição visual",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:48",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-34",
    "priority": "P1",
    "title": "Uma ação primária por tela",
    "acceptance": "ficha→consultar, checklist→registrar resposta, incidente→salvar; risco tem destaque sem competir com navegação",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:49",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-35",
    "priority": "P1",
    "title": "Raio/sombra/borda/padding tokenizados",
    "acceptance": "varredura CSS/componentes; mesmas variantes, sem valores arbitrários",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:50",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-36",
    "priority": "P0",
    "title": "Safe areas e teclado",
    "acceptance": "testar notch, barra inferior, teclado, rotação, viewport pequeno; CTA/campo visível, sem conteúdo crítico oculto",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:51",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-37",
    "priority": "P1",
    "title": "Modais dispensáveis",
    "acceptance": "X/Cancelar/Esc, backdrop ou swipe quando seguro; preservar rascunho, confirmar perda; foco restaurado",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:52",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-38",
    "priority": "P1",
    "title": "Listas/tabelas",
    "acceptance": "colunas prioritárias, sort acessível, cartões mobile, detalhe expandido; truncamento com alternativa por toque/teclado",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:53",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-39",
    "priority": "P1",
    "title": "Formulário em coluna única no mobile",
    "acceptance": "grupos lógicos, labels persistentes, teclado correto, preenchimento sem scroll horizontal",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:54",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-40",
    "priority": "P1",
    "title": "Dark mode verificado",
    "acceptance": "tema claro/escuro se previsto, contraste em todos os estados/fotos/diagramas; respeitar preferência, não inverter imagem técnica",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:55",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-41",
    "priority": "P1",
    "title": "Escala tipográfica 3–4 níveis",
    "acceptance": "título/subtítulo/corpo/legenda com peso e hierarquia em tokens; alarmes legíveis",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:56",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-42",
    "priority": "P1",
    "title": "Corpo confortável",
    "acceptance": "referência proposta corpo 16px CSS (~12pt), preferir 18–20px quando necessário, não encolher para caber; testar zoom/texto ampliado",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:57",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-43",
    "priority": "P1",
    "title": "Tokens de fonte e line-height",
    "acceptance": "xs–3xl ou escala equivalente, unidades relativas; sem px arbitrário de texto em cada componente",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:58",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-44",
    "priority": "P1",
    "title": "Linhas de leitura",
    "acceptance": "textos longos ~50–75 caracteres/linha em viewport amplo; mobile adapta sem scroll horizontal, tabelas técnicas com acesso completo",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:59",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-45",
    "priority": "P0",
    "title": "Contraste texto AA",
    "acceptance": "texto normal mínimo 4,5:1; grande 3:1; medir pares reais em todos temas; UI não textual segue UX-48",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:60",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-46",
    "priority": "P0",
    "title": "Rótulos críticos íntegros",
    "acceptance": "OK/NOK, não verificado, bloqueado, alarme, risco, revisão, CTA legíveis a 320 px e zoom 200%; quebra de linha",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:61",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-47",
    "priority": "P2",
    "title": "Proporção de paleta",
    "acceptance": "60/30/10 como heurística, não meta matemática; neutros para fundo, cor de ação com hierarquia; não suprimir alertas",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:62",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-48",
    "priority": "P0",
    "title": "Contraste não textual",
    "acceptance": "3:1 onde necessário para identificar campos/estados/ícones; teste contra fundo adjacente",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:63",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-49",
    "priority": "P0",
    "title": "Nunca só cor",
    "acceptance": "status com texto/ícone, equipe com nome, gráfico com rótulo/forma; simulação daltonismo/teste sem cor",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:64",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-50",
    "priority": "P0",
    "title": "Cores semânticas consistentes",
    "acceptance": "sucesso/erro/atenção/informação/bloqueio; vermelho/azul de equipe em tokens separados",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:65",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-51",
    "priority": "P1",
    "title": "Neutros completos",
    "acceptance": "escala neutra 50–900 ou equivalente, superfícies/texto/bordas contrastantes e legíveis",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:66",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-52",
    "priority": "P1",
    "title": "Tokens semânticos de cor",
    "acceptance": "surface, text-primary, border-default, status-* e team-*; centralizar temas, não espalhar hex",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:67",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-53",
    "priority": "P0",
    "title": "Foco visível",
    "acceptance": "tab order lógico, :focus-visible, sem obstrução, foco de modal, link skip-to-content quando aplicável",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:68",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-54",
    "priority": "P0",
    "title": "Texto ampliado e reflow",
    "acceptance": "200% zoom, dispositivo com fonte grande e 320px; nada crítico cortado; zoom permitido no meta viewport",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:69",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-55",
    "priority": "P1",
    "title": "Estados antes do default",
    "acceptance": "hover/focus/active/disabled/loading/error/empty/offline/read-only/sync conflict/expired; storybook ou página de exemplos",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:70",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-56",
    "priority": "P1",
    "title": "Uso de design tokens",
    "acceptance": "auditoria de cores/espaços/raios/tipografia/sombras; exceções para valores técnicos/asset documentadas",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:71",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-57",
    "priority": "P1",
    "title": "Estados assíncronos documentados",
    "acceptance": "skeleton, spinner de operação breve, empty/failure/retry; indicador não bloqueia teclado, aria-live quando necessário",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:72",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-58",
    "priority": "P1",
    "title": "Variantes de botão",
    "acceptance": "primário/secundário/ghost/destrutivo, ícone com label, loading/disabled; sem submit duplo",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:73",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-59",
    "priority": "P1",
    "title": "Inventário de componentes duplicados",
    "acceptance": "localizar duplicatas e consolidar progressivamente; testes de regressão e compatibilidade das props",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:74",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-60",
    "priority": "P1",
    "title": "Documentação de uso",
    "acceptance": "quando usar/não usar, estados, exemplos, acessibilidade e restrições de componentes",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:75",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-61",
    "priority": "P1",
    "title": "API de componentes consistente",
    "acceptance": "size, variant, disabled, loading ou equivalente; contrato tipado/documentado e testes",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:76",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-62",
    "priority": "P2",
    "title": "i18n/RTL",
    "acceptance": "PT-BR, termos OEM e glossário PT/EN/IT; strings externalizadas, datas/unidades locais; RTL somente se mercado exigir, N/A justificado até lá",
    "status": "N/A",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:77",
    "action": "Revisar se o escopo ou o mercado mudar."
  },
  {
    "id": "UX-63",
    "priority": "P1",
    "title": "Alvos de toque 44–48px",
    "acceptance": "medir áreas clicáveis, preferir 48px para luvas; exceções documentadas com alternativa adequada",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:78",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-64",
    "priority": "P1",
    "title": "Zona do polegar",
    "acceptance": "navegação inferior e ações principais ao alcance quando adequado; não ocultar risco/alerta, respeitar safe area/teclado",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:79",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-65",
    "priority": "P0",
    "title": "Espaçamento entre alvos",
    "acceptance": "OK/NOK/N/A/bloqueado espacialmente distintos e sem toque acidental; testar pressão/luvas em ambiente seguro",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:80",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-66",
    "priority": "P1",
    "title": "Gestos com alternativa",
    "acceptance": "swipe, zoom, long press e drag têm botão/teclado; não depender de gestos para segurança",
    "status": "N/A",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:81",
    "action": "Revisar se o escopo ou o mercado mudar."
  },
  {
    "id": "UX-67",
    "priority": "P1",
    "title": "Skeleton para conteúdo",
    "acceptance": "estrutura estável sem shimmer excessivo, reduced-motion; erro/timeout real; spinner para operação curta sem estrutura previsível",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:82",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-68",
    "priority": "P0",
    "title": "Sucesso e erro verificáveis",
    "acceptance": "confirmação inline/toast acessível; diferenciar salvo local de sync; alerta crítico persistente, não apenas toast efêmero",
    "status": "PARCIAL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:83",
    "action": "Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional."
  },
  {
    "id": "UX-69",
    "priority": "P1",
    "title": "Progresso multi-etapa",
    "acceptance": "checklist n de itens aplicáveis, diagnóstico/ocorrência passos, revisão pendente; não contabilizar N/A/bloqueado como OK",
    "status": "FAIL",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:84",
    "action": "Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha."
  },
  {
    "id": "UX-70",
    "priority": "P0",
    "title": "Testes em aparelhos reais e acessibilidade",
    "acceptance": "leitor de tela (TalkBack/NVDA equivalente), teclado, fonte maior, contraste, movimento reduzido e dispositivos reais; emulados não substituem campo",
    "status": "BLOQUEADO",
    "kind": "ux",
    "checklist_ref": "docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md:85",
    "action": "Agendar validação com participantes autorizados."
  },
  {
    "id": "VIS-08",
    "priority": "P1",
    "title": "Cobertura visual de máquinas, componentes e localização",
    "acceptance": "Imagem aplicável ou lacuna explícita; distinguir referência de instalação confirmada",
    "status": "PARCIAL",
    "kind": "extension",
    "checklist_ref": "docs/EXTENSIONS.json",
    "action": "Revisar por critério de aceite"
  },
  {
    "id": "VIS-09",
    "priority": "P1",
    "title": "Pesquisa visual de lacunas",
    "acceptance": "Acervo autorizado primeiro; OEM, PDF, vídeo com timestamp e direitos; registrar buscas negativas",
    "status": "NÃO VERIFICADO",
    "kind": "extension",
    "checklist_ref": "docs/EXTENSIONS.json",
    "action": "Revisar por critério de aceite"
  },
  {
    "id": "VIS-10",
    "priority": "P1",
    "title": "Ficha contextual por imagem",
    "acceptance": "Função, localização, sintomas, recorrência comprovada ou desconhecida, PN compatível, solução citada, revisão e segurança",
    "status": "NÃO VERIFICADO",
    "kind": "extension",
    "checklist_ref": "docs/EXTENSIONS.json",
    "action": "Revisar por critério de aceite"
  },
  {
    "id": "VIS-11",
    "priority": "P1",
    "title": "Visual em procedimentos e diagnóstico",
    "acceptance": "Cada etapa que exige reconhecimento visual vincula figura aplicável ou declara lacuna; sem inventar",
    "status": "NÃO VERIFICADO",
    "kind": "extension",
    "checklist_ref": "docs/EXTENSIONS.json",
    "action": "Revisar por critério de aceite"
  },
  {
    "id": "OPS-18",
    "priority": "P1",
    "title": "Auditoria diária e de erros",
    "acceptance": "Ronda observacional versionada, evidências, NOK, incidentes, recorrência, revisão e handover",
    "status": "PARCIAL",
    "kind": "extension",
    "checklist_ref": "docs/EXTENSIONS.json",
    "action": "Homologar rotinas, integrar revisão humana e OS; manter relato distinto de intervenção autorizada."
  },
  {
    "id": "GOV-13",
    "priority": "P1",
    "title": "Backlog permanente na aplicação",
    "acceptance": "Lista somente leitura de requisitos, status, prioridade, aceite e fonte; atualizar por revisão Git, não por checkbox local",
    "status": "PARCIAL",
    "kind": "extension",
    "checklist_ref": "docs/EXTENSIONS.json",
    "action": "Revisar por critério de aceite"
  }
];
