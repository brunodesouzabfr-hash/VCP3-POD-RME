"""Create evidence-led matrices from the two user-supplied checklists."""
from pathlib import Path
from collections import Counter
import csv
import json

ROOT=Path(__file__).resolve().parents[1]
TECH=ROOT/'docs/checklists/VCP3_CHECKLIST_01_AUDITORIA_CODEX_ASTRA.md'
UX=ROOT/'docs/checklists/VCP3_CHECKLIST_02_IMPLEMENTACAO_UX_UI_CODEX_ASTRA.md'

def table(path,kind):
    out=[]
    for line_no,line in enumerate(path.read_text(encoding='utf-8').splitlines(),1):
        if not line.startswith('| '): continue
        cells=[x.strip() for x in line.strip().strip('|').split('|')]
        if len(cells)<(5 if kind=='technical' else 4) or cells[0] in ('ID','---'): continue
        if kind=='technical': ident,priority,title,acceptance,source=cells[:5]
        else: ident,priority,title,acceptance=cells[:4];source='Checklist UX/UI'
        if kind=='technical' and not any(ident.startswith(p) for p in ('GOV-','DAT-','AST-','VIS-','PRT-','ELC-','RAG-','DIA-','OPS-','TRN-','KPI-','TEC-')): continue
        out.append(dict(id=ident,priority=priority,title=title,acceptance=acceptance,source=source,checklist_line=line_no,kind=kind))
    return out

partial=set('GOV-01 GOV-02 GOV-03 GOV-06 GOV-12 DAT-01 DAT-02 DAT-03 DAT-04 DAT-05 DAT-06 DAT-08 DAT-10 DAT-11 DAT-12 AST-01 AST-03 AST-04 AST-06 VIS-01 VIS-04 VIS-06 PRT-01 PRT-03 RAG-01 RAG-03 RAG-06 RAG-07 DIA-01 DIA-02 DIA-03 DIA-04 DIA-06 TRN-02 TRN-03 TRN-04 TRN-05 TEC-01 TEC-02 TEC-07 TEC-15 TEC-16'.split())
blocked=set('DAT-07 PRT-02 ELC-02 ELC-05 RAG-02 RAG-04 RAG-05 RAG-09 OPS-02 OPS-03 OPS-05 OPS-09 OPS-13 OPS-14 OPS-16 KPI-02 KPI-04 KPI-05 KPI-08 TEC-04 TEC-05 TEC-08 TEC-09 TEC-10 TEC-11 TEC-13 TEC-14'.split())
passed={'VIS-02':'ingestion/build.py valida os hashes dos 1.706 recursos apontados pelos DOCX; tests/test_library.py verifica arquivos e vínculos reais.','RAG-03':'api/library.py retorna documento, SOP, revisão, data, seção e chunk; tests/browser.py abre o resultado da VSOP-024 até a fonte.'}
na={'TEC-12':'N/A: bookmarklet não integra o escopo implementado; o checklist exige não capturar sessões nem fazer scraping sem autorização.','UX-62':'N/A apenas para RTL na operação PT-BR atual, conforme condição do checklist. Externalização de strings e glossário seguem parciais.','UX-66':'N/A porque a UI não exige swipe, long-press ou drag. Zoom e ações usam controles visíveis.'}
ux_partial=set('UX-02 UX-03 UX-04 UX-05 UX-07 UX-08 UX-10 UX-11 UX-12 UX-13 UX-14 UX-15 UX-16 UX-17 UX-18 UX-19 UX-21 UX-22 UX-26 UX-27 UX-28 UX-29 UX-30 UX-31 UX-32 UX-33 UX-34 UX-35 UX-36 UX-38 UX-39 UX-40 UX-41 UX-42 UX-44 UX-46 UX-47 UX-49 UX-50 UX-53 UX-55 UX-57 UX-58 UX-60 UX-61 UX-63 UX-64 UX-67 UX-68'.split())
ux_blocked={'UX-70':'Dispositivos físicos, leitor de tela e teste com luvas não estão disponíveis no ambiente.', 'UX-01':'Pesquisa com papéis do site depende de participantes autorizados.','UX-06':'Não houve participantes do site; o checklist pede teste real com usuários autorizados.','UX-09':'Não há analytics aprovado nem observação de campo autorizada.'}
rows=table(TECH,'technical')+table(UX,'ux')
assert sum(r['kind']=='technical' for r in rows)==106
assert sum(r['kind']=='ux' for r in rows)==70
for r in rows:
    i=r['id'];kind=r['kind']
    if i in na: status='N/A';evidence=na[i];action='Revisar se o escopo ou o mercado mudar.'
    elif i in passed: status='PASS';evidence=passed[i];action='Preservar e repetir a verificação quando o código de busca ou ingestão mudar.'
    elif i in ux_blocked: status='BLOQUEADO';evidence=ux_blocked[i];action='Agendar validação com participantes autorizados.'
    elif i in partial or i in ux_partial:
        status='PARCIAL'
        evidence=('apps/web/src, api e tests implementam parte do critério; pelo menos um subcritério, combinação de viewport, medição de acessibilidade ou evidência de campo ainda falta.' if kind=='ux' else 'Código e base local inspecionados. Há implementação parcial rastreável, mas ao menos um critério da linha não está atendido ou não tem ensaio suficiente.')
        action='Completar os subcritérios e testes da linha; manter o limite entre consulta documental e autorização operacional.'
    else:
        fail_prefix=('OPS-','KPI-','PRT-','ELC-')
        fail_ids={'GOV-08','GOV-12','DAT-09','AST-02','AST-05','VIS-03','VIS-05','VIS-07','RAG-05','RAG-08','DIA-05','TRN-01','TEC-03','TEC-06'}
        status='FAIL' if kind=='ux' or i.startswith(fail_prefix) or i in fail_ids else 'BLOQUEADO'
        evidence=('Inspeção do repositório não encontrou o fluxo, serviço, modelo ou teste exigido. Os registros locais não constituem um CMMS homologado.' if status=='FAIL' else 'Depende de identidade, conteúdo OEM/corporativo, revisão institucional, dispositivo ou integração indisponível/não autorizada.')
        action='Implementar em fase separada, com dados sintéticos, requisitos de segurança e dependências da linha.'
    if i=='GOV-12':status='PARCIAL';evidence='docs/NEXT_HANDOFF.md e docs/DECISIONS.md registram decisões e próximos passos, mas não há auditoria append-only de alterações de dados.';action='Adicionar o log append-only ao backend transacional.'
    if i=='GOV-04':status='PARCIAL';evidence='private/ e registros detalhados estão ignorados pelo Git; o repositório GitHub foi confirmado privado na publicação do código. Não há RBAC, auditoria CDN ou revisão de produção.';action='Revisar build, cache, acesso e logs antes de hospedar a aplicação.'
    if i=='GOV-05':status='FAIL';evidence='api/server.py aceita um token global opcional e limita host a loopback. Não existe SSO, RBAC, isolamento por ativo/registro nem expiração de sessão.';action='Implementar autenticação e autorização server-side por papel e recurso.'
    if i=='TEC-08':status='PARCIAL';evidence='Deploy Vercel sintético com status READY, snapshot confirmado por HTTP autenticado e recarga offline testada no Chromium a 390 px.';action='Validar a instalação em Android e preparar acesso remoto ao acervo real somente com autorização.'
    if i=='TEC-01':status='PARCIAL';evidence='Snapshot HTML e PWA sintética compartilham o frontend. Busca, documento e recarga offline testados a 390 px. Instalação e atualização em dispositivo real pendentes.';action='Validar no PC corporativo e no Android.'
    r.update(status=status,evidence=evidence,action=action,route_or_component='apps/web/src/, api/, ingestion/' if kind=='technical' else 'apps/web/src/ e tests/browser.py',test='docs/TEST_REPORT.md; não implica cobertura completa desta linha.',checklist_ref=f'docs/checklists/{TECH.name if kind=="technical" else UX.name}:{r["checklist_line"]}')

out=ROOT/'docs'
extra=json.loads((out/'EXTENSIONS.json').read_text())
for entry in extra:
    entry.update(source='Evolução visual e governança',checklist_ref='docs/EXTENSIONS.json',checklist_line=None,
        route_or_component='apps/web/src/',test='docs/FIELD_RELEASE.md',action='Revisar por critério de aceite',
        evidence='Requisito adicional sem homologação integral.')
    rows.append(entry)
review={
        'GOV-04':'Repositório público. Acervo aprovado para esta entrega, sem gestão de acesso por perfil.',
        'TEC-08':'Saída estática com acervo aprovado. Sem SSO ou autenticação individual.',
        'TEC-01':'PWA estática com índice textual. Dispositivo físico e política de atualização pendentes.',
        'UX-63':'Marca, botões e abas com altura mínima de 48 px. Falta medir todas as rotas e luvas.',
        'UX-64':'Cinco atalhos inferiores. Menu duplicado removido, abas complementares com avanço.',
        'VIS-08':'Oito fotos de seleção. Identificação de componentes e variantes ainda requer revisão.',
        'AST-02':'Scanner com alternativa de digitação. Sem ensaio de câmera física.',
        'DIA-03':'Consulta em etapas, sem autorização de intervenção ou validação de árvore OEM.',
        'VIS-05':'Seleção sincronizada entre ponto e lista no pacote local.',
        'VIS-06':'Visualizador local com reprodução de trechos e tempo de origem.',
        'GOV-13':'Matriz pesquisável e filtrável com referência ao critério original.',
        'TEC-02':'Data das novas cópias exibida. Política de expiração ainda pendente.'}
for row in rows:
    if row['id'] in review:
        row.update(status='PARCIAL',evidence=review[row['id']],test='docs/FIELD_RELEASE.md')
local={
'OPS-01':'Seleção obrigatória BLUE/RED por sessão com indicador no topo. Falta identidade autenticada.',
'OPS-06':'Ronda observacional v1 por máquina. Falta homologação da rotina e cobertura por escala.',
'OPS-09':'Respostas obrigatórias e desvio exige relato. Falta validação por limites aprovados.',
'OPS-10':'Desvio ou dúvida gera ocorrência no próprio registro local. Falta fluxo de escalonamento central.',
'OPS-11':'Relatos e fotos locais com autor declarado, hora e ativo. Falta histórico compartilhado.',
'OPS-18':'Guia opcional, ronda, fotos e contagem por código e ativo. Faltam revisão supervisionada e passagem de turno.'}
for row in rows:
    if row['id'] in local:
        row.update(status='PARCIAL',evidence=local[row['id']],test='tests/shift_browser.py',route_or_component='apps/web/src/Shift.tsx',action='Homologar com RME e segurança, integrar ao backend autenticado.')
pilot={
'OPS-05': 'Cálculo de propostas por calendário com âncora e IDs estáveis. Sem persistência de OS, contador ou escala homologada.',
'TEC-03':'Fila privada cifrada por conta, reenvio na reconexão e UUID com confirmação. Conflito 409 conserva o registro. Falta tela de revisão de conflitos.',
'GOV-05':'Piloto isolado com credencial individual expirada ou revogável e perfis técnico ou consulta. Sem SSO e sem restrição por máquina.',
'OPS-11':'Histórico por máquina compartilhado entre BLUE e RED no piloto. Falta homologar o recebimento e tratamento da ocorrência.',
'OPS-01':'A equipe é escolhida por sessão. Servidor privado identifica o autor da ronda. Faltam SSO e atribuição de ativos.',
'OPS-18':'Piloto privado sincroniza relatos e fotos e calcula contagem por código e ativo. Faltam fluxo formal de revisão e handover.'}
for row in rows:
    if row['id'] in pilot:
        row.update(status='PARCIAL',evidence=pilot[row['id']],test='tests/test_operations.py e tests/team_browser.py',
                   route_or_component='operations/ e apps/web/src/Shared.tsx',
                   action='Validar escopo, acesso, recuperação e conflitos com TI em ambiente corporativo autorizado.')
technical_review={
'RAG-01':'Busca lexical preservada com prioridade de texto substantivo e âncora de procedimento para código VSOP.',
'RAG-02':'Soluções exigem família; filtros excluem histórico, revogados e referências cruzadas de outro equipamento. Variante, firmware, acesso e vigência local ainda pendentes.',
'RAG-06':'Consulta direta exibe hipóteses, evidências e encaminhamento do catálogo, com trecho exato sob demanda. Sem modelo generativo ou autorização de intervenção.',
'RAG-07':'Código literal desconhecido termina sem substituição; revogados e arquivados excluídos. Ainda falta teste completo de conflitos e revisão pelo site.',
'DIA-01':'Abertura de relato de desvio no ativo/família selecionada, inclusive transportadores. Rascunho técnico separado; acesso corporativo e revisão ainda pendentes.',
'DIA-02':'Exibe hipótese, transcrição na fonte, vigência/local pendentes e histórico. Validação local exige revisão externa; não há promoção automática.',
'DIA-04':'Filtro literal por família na consulta de soluções. Variação e firmware continuam dependentes de validação física.',
'DAT-03':'Complemento privado opcional lê hipóteses da planilha sem alterar IDs ou catálogo aprovado; prova de causa e curadoria pendentes.',
'AST-01':'Campos de planta/área/linha/tag/subsistema/componente em rascunho local; não são cadastro mestre validado.',
'AST-03':'Ficha existente preservada; consulta e complemento privado filtrados pelas famílias. Aceites por unidade e manuais OEM seguem pendentes.',
'TRN-03':'Fila de questões documentais sem gabarito presumido e registro de responsável/fonte. Falta validação oficial.',
'GOV-03':'Transcrição na fonte não implica vigência, variante ou aprovação local. Revogação explícita bloqueia recuperação de soluções.',
'GOV-12':'Matriz e handoff registram esta evolução; histórico corporativo append-only segue pendente.',
}
for row in rows:
    if row['id'] in technical_review:
        row.update(status='PARCIAL',evidence=technical_review[row['id']],test='tests/technical_browser.py; tests/test_library.py; docs/TECHNICAL_KNOWLEDGE.md',
                   route_or_component='apps/web/src/TechnicalCenter.tsx; TechnicalRegister.tsx; api/library.py',
                   action='Validar escopo restante e aprovação institucional; preservar evidências e não promover rascunho a procedimento.')
maintenance_review={
 'OPS-07':'Catálogo existente de 75 propostas (45 PM e 30 rondas/revisões), filtros por família e tipo, vínculo a fonte e relato pendente por ID. Sem aprovação, critérios homologados ou execução.',
 'OPS-06':'Ronda existente e atalhos de manutenção/erro; cobertura por 17 famílias no diário. Faltam rotina e escala homologadas.',
 'OPS-10':'Desvio, erro simples ou serviço com risco/dúvida cria relato pendente; não exige foto. Não fecha OS nem substitui escalonamento oficial.',
 'OPS-11':'Registro rápido estruturado com categoria, risco relatado, situação, ativo, turno, autor, fonte, fotos opcionais, histórico local ou piloto privado. Falta revisão formal, gestão de OS e aprovação.',
 'OPS-18':'Diário preserva registros v1 e conta relatos por ativo/código ou categoria sem código. Não é causa raiz nem indicador de confiabilidade homologado.',
}
for row in rows:
    if row['id'] in maintenance_review:
        row.update(status='PARCIAL',evidence=maintenance_review[row['id']],test='tests/technical_browser.py; tests/test_operations.py; docs/MAINTENANCE_AUDIT.md',
                   route_or_component='apps/web/src/MaintenanceCenter.tsx; Shift.tsx; Shared.tsx; operations/store.py',
                   action='Homologar rotinas, integrar revisão humana e OS; manter relato distinto de intervenção autorizada.')
mentor_review={
 'OPS-04':'Jornada do Mentor com atalhos por equipe, consulta explícita de contagem histórica local e rascunho de passagem por ativo; sem estado de máquina, agenda homologada ou recebimento.',
 'OPS-07':'75 propostas acessíveis como playbooks de consulta (rápido, guiado, estudo), referências e vínculo a relato/rascunho; não são procedimentos vigentes ou plano aprovado.',
 'OPS-13':'Rascunho local de passagem por ativo, período declarado, pendências, ações, responsável e evidência; exportável, não publicado nem recebido.',
 'OPS-16':'Lições locais estruturadas por tag, autor declarado, turno, fonte e hipóteses; foto opcional, exportação e status fixo pendente; aprovação corporativa ainda bloqueada.',
 'DIA-03':'Triagem observacional por unidade com escolha de risco/dúvida, escalonamento bloqueante, código literal/família e hipótese vinculada; sem testes físicos ou sequência autorizada.',
 'DIA-05':'Narrativa registra hipótese descartada e cadeia dos porquês com evidências; RCA formal, FMEA e análise institucional pendentes.',
 'TRN-03':'Três níveis de leitura dos playbooks candidatos; pontos-chave e razões documentais; faltam glossário, tarefas aprovadas e treinamento validado.',
 'KPI-01':'Análise de relatos locais por família/equipe/data, sem métricas de operação nem relatório corporativo homologado.',
 'KPI-06':'Grupos de relatos por família/tag/código ou categoria sem código; exclui serviços, não infere falhas independentes nem causa.',
 'KPI-08':'Análise vazia quando sem dados; Golden Baseline coleta leitura contextual e fonte, sem limites/validação ou KPI inventado.',
}
for row in rows:
    if row['id'] in mentor_review:
        row.update(status='PARCIAL',evidence=mentor_review[row['id']],test='tests/mentor_browser.py; docs/MENTOR_RME.md',
                   route_or_component='apps/web/src/Mentor.tsx; mentor.ts; mentorStore.ts',
                   action='Integrar revisão autenticada e autorização por recurso, validar escopo e conteúdo com técnicos; não promover rascunhos a instruções.')
shared_review={
 'GOV-04':'Mentor privado separado da edição pública, respostas no-store, fotos sob demanda no escopo concedido; sem conteúdo privado em cache/IndexedDB Mentor. Diário legado e governança corporativa seguem pendentes.',
 'GOV-05':'MentorRepository concede leitura e capacidades distintas por conta + família + tag, negado por padrão, verificadas no servidor. Testes de IDOR, revogação e papéis; não altera a autorização ampla do diário legado, nem implementa SSO.',
 'GOV-06':'Revisão por conta distinta, devolução com justificativa; REVISADO é curadoria de registro, nunca liberação operacional. Requisitos locais e documentos vigentes ainda devem ser homologados.',
 'GOV-08':'Registros imutáveis na API Mentor, eventos e trilha de concessões/revogação/leitura/recebimento, autores e tempos do servidor; idempotência transacional. Administrador do banco/CLI não possui trilha inviolável ou identidade institucional.',
 'GOV-09':'Curadoria privada de lição/baseline/playbook/plano/handover com PENDENTE, REVISADO, DEVOLVIDO; identidade documental conferida, revogação/alteração bloqueia revisão positiva. Publicação de procedimento vigente, retirada e substituição institucional pendentes.',
 'OPS-05':'Planner privado registra proposta por tag, playbook e fonte, âncora e frequência declaradas; prévia determinística após revisão independente, mês civil e semanas distintos, sem OS/agenda/ciclos ou plano operacional homologado.',
 'OPS-07':'75 playbooks candidatos anteriores; nova curadoria por tag, documento atual, critérios, competência, evidência e segurança; sem validação local automática ou execução.',
 'OPS-13':'Passagem compartilhada com snapshot preservado, autoria autenticada e revisão independente; recebimento por conta com capacidade distinta. Escala, adendos, destinatário nominal, integração e homologação seguem pendentes.',
 'OPS-14':'Recebimento explícito de passagem revisada por conta autorizada distinta do autor; não resolve pendências, turno é metadado. Ainda não seleciona último período real nem detecta sobreposição.',
 'OPS-15':'Histórico privado paginado por família/tag e tipo, estados e eventos com autor/data; filtros por período/causa/alarme e timeline consolidada ainda pendentes.',
 'OPS-16':'Lições e referência de condição enviadas ao piloto por conta concedida, evidências, revisão independente/devolução e histórico. Ainda não é caso publicado ou procedimento homologado.',
 'KPI-08':'Baseline privado registra leitura declarada com fonte; planner só calcula datas propostas após revisão de registro. Nenhum histórico, ganho operacional, limite ou indicador fabricado.',
 'TEC-04':'Mentor privado com credencial individual, expiração/revogação, verificação por recurso e testes de acesso; SSO/IAM, gateway e autenticação institucional não homologados.',
 'TEC-05':'Mentor adiciona três tabelas SQLite transacionais no volume privado existente e backup/restore sintéticos; não é banco corporativo aprovado, faltam criptografia em repouso, gestão de retenção e homologação.',
 'TEC-03':'Outbox cifrada do diário legado preservada. Mentor compartilhado online com UUID e reenvio idempotente na sessão; offline encerra acesso sem cache privado. Fila e resolução de conflitos do Mentor pendentes.',
}
for row in rows:
    if row['id'] in shared_review:
        row.update(status='PARCIAL',evidence=shared_review[row['id']],test='tests/test_mentor.py; tests/mentor_shared_browser.py; docs/MENTOR_SHARED.md',
                   route_or_component='operations/mentor.py; operations/server.py; apps/web/src/MentorWorkspace.tsx',
                   action='Homologar identidade, autorização local e retenção; integrar fluxo corporativo somente após aprovação. Preservar estado de curadoria separado de autorização operacional.')
# The 68 original technical partials retain the exact ID and concrete closure action.
resolution=json.loads((out/'RESOLUCAO_68.json').read_text())
assert len(resolution)==68 and set(resolution)<=set(r['id'] for r in rows)
guide_evidence={
 'AST-02':'Scanner com confirmação de família/tag, rejeição de desconhecido e seleção manual; câmera física pendente.',
 'GOV-06':'Guia pergunta risco antes da consulta de falha e separa observação, hipótese, revisão e autorização. Homologação local pendente.',
 'RAG-02':'Filtro por família e histórico; trecho carregado confere ID/hash com metadados. Variante, firmware e autorização ainda não completos.',
 'RAG-06':'Guia apresenta hipótese e uma referência por vez, com origem, revisão e lacuna; não gera procedimento.',
 'RAG-07':'Risco/desconhecido levam a registro/escalada; hipótese não vira instrução; fonte histórica ou incompatível não entra nos trechos.',
 'DIA-01':'Relato guiado por categoria, risco, situação, tag, autoria, descrição, código opcional e evidência; campos restantes pendentes.',
 'DIA-03':'Jornada de falha por família, risco, sintoma, hipótese, VSOP e registro sem liberar operação; árvores aprovadas pendentes.',
 'DIA-04':'Literal de alarme preserva pontuação e espaços internos; códigos de interface selecionados explicitamente.',
 'OPS-04':'Início com cinco objetivos e quatro destinos. Informações reais de turno e OS ainda dependem de integração.',
 'OPS-06':'Ronda com uma pergunta por etapa e desvio destacado; checklist oficial pendente.',
 'OPS-07':'Consulta de rotina candidata com fonte, periodicidade rotulada e registro de serviço; plano oficial pendente.',
 'OPS-09':'Exige escolha por pergunta; desvio/dúvida não demanda foto nem nova inspeção. N/A e critérios específicos pendentes.',
 'OPS-10':'Respostas e incidente persistidos no mesmo Entry; OS e deduplicação entre incidentes pendentes.',
 'OPS-11':'Guia salva Entry no diário existente ou fila cifrada no piloto privado, com autoria e revisão pendente.',
 'OPS-13':'Rascunho guiado local com status, período informado e autoria; caminho privado para curadoria existente; publicação oficial pendente.',
 'TRN-02':'Trilhas em quatro etapas e fontes recolhidas; conteúdo por ativo ainda depende de homologação.',
 'TRN-04':'Quiz com feedback depois de três etapas; progressão persistente e perguntas específicas pendentes.',
 'TEC-01':'Quatro destinos responsivos e rotas antigas preservadas; instalação física pendente.',
 'TEC-16':'Guia com uma decisão por etapa, alvos amplos, design responsivo; validação com técnicos e luvas pendente.',
}
for row in rows:
    if row['id'] in resolution:
        r=resolution[row['id']]
        row['action']=r['action']+' Papel proposto: '+r['owner']+'. Aceite: '+r['proof']
    if row['id'] in guide_evidence:
        row['evidence']+=' | Onda guia: '+guide_evidence[row['id']]
        row['test']+='; tests/guided_browser.py; docs/GUIA_RME.md'
        row['route_or_component']+='; apps/web/src/Guide.tsx; GuideRecord.tsx'
    if row['id']=='TRN-05':
        row.update(status='PASS',evidence='Lesson exibe limite de formação e perfil técnico habilitado em todas as etapas; teste browser verifica respostas correta/incorreta sem habilitação ou liberação.',test='tests/guided_browser.py',route_or_component='apps/web/src/assistance.tsx',action='Preservar o limite; repetir teste ao modificar treinamento. Não comprova habilitação real.')
assert len({r['id'] for r in rows})==len(rows)
keys=['id','priority','title','acceptance','status','kind','checklist_ref','action']
snapshot=[{k:r[k] for k in keys} for r in rows]
(ROOT/'apps/web/src/developmentBacklog.ts').write_text('// Gerado por scripts/audit_matrix.py\nexport const developmentBacklog = '+json.dumps(snapshot,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')

(out/'AUDIT_MATRIX.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
with (out/'AUDIT_MATRIX.csv').open('w',encoding='utf-8-sig',newline='') as f:
    fields=['id','kind','priority','status','title','acceptance','source','checklist_ref','checklist_line','route_or_component','test','evidence','action']
    w=csv.DictWriter(f,fieldnames=fields,lineterminator="\n");w.writeheader();w.writerows({k:r[k] for k in fields} for r in rows)
counts={k:dict(Counter(r['status'] for r in rows if r['kind']==k)) for k in ('technical','ux','extension')}
lines=['# Auditoria VCP3 POD-RME','', 'Matriz da auditoria dos requisitos do código inspecionado. PASS requer prova executada. As limitações e resultados de cada teste aparecem em TEST_REPORT.md. Os checklists originais estão versionados em docs/checklists/.','', '## Cobertura','',f"- Requisitos técnicos: 106. Status: {counts['technical']}.",f"- Requisitos UX/UI: 70. Status: {counts['ux']}.",'',f"Extensões · {len(extra)}. {counts['extension']}",'','O arquivo CSV conserva o texto integral do aceite e oferece filtros. JSON preserva os campos estruturados.','', '## Achados','','- A aplicação é uma PWA de consulta local com busca lexical, fontes, procedimentos, mídias, treinamento, mapa e navegação móvel. Guia por objetivo, quatro destinos, ronda e relatos sequenciais, sem execução industrial ou CMMS oficial. Ver GUIA_RME.md e RESOLUCAO_68.md.', '- A consulta local usa JSON. O piloto separado em operations/ oferece diário em SQLite com dois perfis e fila cifrada por usuário. O Mentor privado acrescenta concessões por família/tag e eventos auditados, sem SSO institucional ou garantia contra administrador do banco.', '- Há escolha de turno e ronda com ocorrências locais ou compartilhadas em piloto privado. O Mentor acrescenta playbooks de consulta e rascunhos locais de lições, referência e passagem por ativo, com triagem observacional e análise de relatos. O Mentor privado acrescenta propostas PM, revisão independente e recebimento por escopo. Faltam planos oficiais, OS, escalas, aprovação corporativa e KPIs operacionais. Registros candidatos não equivalem a operação validada.', '- A Vercel serve o snapshot autorizado. Registros de ronda ficam no navegador. Hospedagem operacional exige aprovação e controle de acesso.', '- O Chromium foi observado em 320×640, 360×640, 390×844 e 1440×960 no guia. Não houve testes em aparelho físico, com leitor de tela, luvas, fonte ampliada de 200% ou toda a grade pedida.', '- Hashes e conteúdo documental verificam integridade e busca. Não certificam vigência, variante, aplicabilidade, direitos ou autorização de intervenção.','', '## Artefatos','','- AUDIT_MATRIX.csv e AUDIT_MATRIX.json: 176 requisitos originais e extensões.', '- TEST_REPORT.md: comandos e resultados executados.', '- BEFORE_AFTER.md, DECISIONS.md, DATA_GAPS.json e NEXT_HANDOFF.md: alterações, decisões, lacunas e próxima execução.', '- DOCUMENT_REGISTRY.json, MEDIA_MANIFEST.json e private/: material restrito que não deve entrar em repositório ou bundle público.','']
(out/'AUDIT_REPORT.md').write_text('\n'.join(lines),encoding='utf-8')
print(counts)
