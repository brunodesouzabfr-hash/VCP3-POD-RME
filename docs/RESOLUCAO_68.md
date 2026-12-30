# Resolução dos 68 critérios técnicos parciais

Base: main 0ff07bccaf8c01eca2fedc359030ea831d0b0774. Os 68 IDs técnicos PARCIAL são preservados. Nesta onda o guia resolve fricção de uso e fortalece os controles; o status vigente continua em AUDIT_MATRIX.json. Nenhuma ação pendente de homologação é considerada concluída. Responsáveis abaixo são papéis propostos, não nomeações ou aprovações corporativas.

| ID | Prioridade | Critério | Próxima ação / solução | Papel proposto | Evidência de fechamento |
|---|---|---|---|---|---|
| GOV-01 | P0 | Inventário repo, stack, dependências e rotas | Inventariar árvore, versões, rotas e comandos por release; automatizar diff de dependências. | Engenharia de software | Build reproduzível, inventário e revisão do commit publicado. |
| GOV-02 | P0 | Governança de fontes, hierarquia, aprovação | Exigir referência aplicável e mostrar pendência quando houver conflito; definir precedência com curadoria. | Curador e segurança | Conflito entre fonte local e OEM termina em revisão; sem alternativa automática. |
| GOV-03 | P0 | Registro de versão e vigência | Vincular revisão/data/hash ao tag, aprovador, validade e documento substituto. | Engenharia local | Revogação retira fonte da consulta operacional e preserva histórico. |
| GOV-04 | P0 | Isolamento e confidencialidade | Auditar pacote, headers CDN, downloads, filas e armazenamento privado; impedir exportação por perfil. | TI e segurança | Inspeção de artefatos e teste de acesso negado por recurso. |
| GOV-05 | P0 | Papéis e mínimo privilégio | Migrar diário legado para concessões por site/família/tag e função; integrar IAM somente aprovado. | TI e segurança | IDOR, expiração, revogação, papéis e anexos isolados. |
| GOV-06 | P0 | Aprovação humana e risco | Manter trava de risco no guia e bloquear aprovação por treino, IA ou formulário; homologar perfis por tarefa. | Segurança e RME | Todos os fluxos críticos testados, sem liberação automática. |
| GOV-08 | P0 | Auditoria append-only | Ampliar eventos append-only do Mentor aos demais registros e operações. | TI | Ator, versão, motivo, horário e entidade; cliente não edita auditoria. |
| GOV-09 | P0 | Fluxo de revisão | Unificar revisão, aprovação técnica/segurança, publicação e revogação de versões. | Curadoria e segurança | Revogação refletida na busca e cache; trilha de versões preservada. |
| GOV-12 | P1 | Documentação e handoff | Atualizar matriz, handoff, decisões e rollback na entrega; designar responsável autorizado. | Engenharia de software | Relatório, critérios, testes, versão e recuperação documentados. |
| DAT-01 | P0 | Ingestão idempotente de originais | Reconciliar originais e deduplicação pelos hashes, preservar relações e explicar contagens. | Curadoria | Reexecução idempotente sem perder documentos/chunks. |
| DAT-02 | P0 | Parsing DOCX/TXT/MD/PDF/OCR | Validar seção/página/valores e OCR por amostra de originais, quarentenar baixa legibilidade. | Curadoria | Comparação visual de trechos com o original, sem parâmetros inferidos. |
| DAT-03 | P1 | Importação dos dois catálogos de falhas | Construir crosswalk entre F e POD-F mantendo IDs e referências separados. | Curadoria | Contagens e links sem sobrescrita. |
| DAT-04 | P0 | Importação de rotinas | Reconciliar R e POD-C; aprovação por tag para periodicidade e tarefa. | Planner e RME | Conflito marcado e proposta sem autorização. |
| DAT-05 | P1 | Ingestão ativos e componentes | Vincular famílias, tags/placas e componentes a unidades físicas, sem preencher ausências. | RME local | IDs e relações validados com evidência de campo. |
| DAT-06 | P1 | Importação multimídia 02 | Reconciliar manifestos de mídia complementar com ZIP, IDs, trilhas e direitos. | Curadoria | Verificar cada vínculo e mídia autorizada. |
| DAT-08 | P1 | Fontes e pesquisa documental | Catalogar OEM por variante, data, licença, idioma, escopo; registrar buscas negativas. | Curadoria | Fontes recuperáveis e classificação; fóruns não operacionais. |
| DAT-10 | P0 | Validação de importações | Estender validação de esquema/hash/ref/enum e quarentena não destrutiva. | Engenharia de dados | Fixtures inválidas preservadas e relatadas; importação válida idempotente. |
| DAT-11 | P1 | Diretórios e contratos de dados | Documentar equivalência dos diretórios 00–16, contratos e versão de API. | Engenharia de software | Mapa completo e contrato validado em CI. |
| DAT-12 | P1 | Conhecimento estático vs dinâmico | Separar originais imutáveis, ocorrências e revisões; promover só por fluxo aprovado. | Curadoria e TI | Relato novo não modifica hash ou versão fonte. |
| AST-01 | P1 | Cadastro/ficha de ativo | Preencher ficha por tag, firmware, risco e plano após coleta autorizada. | RME local | Uma unidade física vinculada e validada por família prioritária. |
| AST-02 | P1 | Identificação via QR e busca manual | Usar scanner com seleção/confirmar cadastro; testar leitura QR real com tag cadastrada. | RME local | QR conhecido e desconhecido, câmera negada e fallback em Android. |
| AST-03 | P1 | Dossiê das 6 máquinas POD | Associar fotos autorizadas, módulos, alarmes e lacunas às seis fichas. | RME e curadoria | Dossiê revisado para cada modelo instalado. |
| AST-04 | P2 | Subsistemas de apoio | Conferir modelos, placas e documentação das famílias auxiliares. | RME local | Identidade física e escopo documental confirmados. |
| AST-06 | P1 | Taxonomia de componentes | Normalizar taxonomia e referências cruzadas por componente e variante. | RME e curadoria | Pesquisa e navegação com fonte aplicável. |
| VIS-01 | P1 | Biblioteca visual pesquisável | Classificar cada imagem por tipo, localização, ativo, documento e licença. | Curadoria visual | Filtros e rastreabilidade por mídia verificados. |
| VIS-04 | P1 | Visualizador de imagem | Exibir origem, seção/página, legibilidade e estado ausente no visualizador. | Curadoria visual e UX | Zoom e legenda por mídia, ausência explicada. |
| VIS-05 | P2 | Anotações derivadas | Anotações em camada derivada versionada e revisável. | Curadoria visual | Comparar hash do original antes e depois; nenhuma posição inventada. |
| VIS-06 | P1 | Biblioteca audiovisual | Indexar vídeos por modelo, legenda, licença e alternativa textual offline. | Curadoria | Vídeo sem autoplay; erro/offline e link de alternativa. |
| PRT-01 | P1 | Catálogo de peças | Coletar PN e catálogo OEM por variante, validar compatibilidade e fonte. | Almoxarifado e RME | Peça identificável sem inferir estoque, medida ou compatibilidade. |
| PRT-03 | P1 | Consumo vinculado | Vincular consumo de peça, unidade/quantidade e evidência à OS/ocorrência. | Almoxarifado e TI | Transação auditada, sem estoque inventado. |
| RAG-01 | P1 | Busca lexical local | Testar aliases, idiomas, código, PN, acentos e recuperação exata. | Engenharia de dados | Corpus de consultas com resultados e falsos positivos medidos. |
| RAG-02 | P0 | Recuperação filtrada | Filtrar família e estado documental antes de ranking; ampliar tag/variante/firmware e acesso. | TI e curadoria | Testes com documentos revogados e de variantes incompatíveis. |
| RAG-06 | P0 | Resposta IA estruturada | Mostrar poucas hipóteses e uma fonte por vez no guia; ampliar citações completas após integração autorizada. | Curadoria e engenharia | Identidade, evidência, hipótese, escopo, lacuna e escalada rastreáveis. |
| RAG-07 | P0 | Abstenção e conflitos | Abster no risco, fonte ausente ou alarme sem correspondência; testar conflitos e adulterações. | Segurança e engenharia | Fluxos terminam em escalada e não produzem instruções inventadas. |
| DIA-01 | P1 | Diário de falhas | Registro por cliques de sintoma, risco e situação; ampliar HMI, componente e autoria validada. | RME e TI | Persistência e auditoria por tag, código e fonte. |
| DIA-02 | P0 | Classes de evidência | Separar relato, hipótese, fonte e validação humana com revisão por evidência. | Curadoria | Rótulos independentes, candidatos nunca tratados como fatos. |
| DIA-03 | P1 | Árvores de diagnóstico | Guia por família, risco, sintoma, referência e registro; homologar árvores e critérios por modelo. | RME e segurança | Ramos desconhecidos e risco escalam; testes de fonte e validação. |
| DIA-04 | P0 | Catálogo de alarmes | Preservar pontuação e literal do alarme; obter variantes/firmware e tabela OEM. | RME e curadoria | Testar códigos próximos e desconhecidos; POD-F não vira HMI. |
| DIA-05 | P2 | RCA e classificação | Registrar hipóteses descartadas e sessão RCA supervisionada (5 porquês/FMEA/Ishikawa). | Engenharia de confiabilidade | Revisão humana e causas separadas de hipóteses. |
| DIA-06 | P1 | Defeitos de qualidade | Adicionar seleção de defeito, contexto/lote redigido e evidência vinculada. | Qualidade e RME | Critério de aceite aprovado por produto e variante. |
| OPS-01 | P1 | Login/seleção turno | Preservar escolha BLUE/RED e distinguir perfil/autenticação; validar escala oficial. | TI e liderança | Turno não autentica, períodos e papéis aprovados. |
| OPS-04 | P1 | Home do turno | Início guiado por objetivo; integrar último handover autorizado, pendências e sync. | Liderança e TI | Dashboard sem inventar status, OS, horário ou turno anterior. |
| OPS-05 | P0 | Scheduler PM | Reutilizar calendário de propostas e integrar planos/contadores aprovados. | Planner | Testar intervalos e deduplicação; sem executar proposta. |
| OPS-06 | P1 | Checklist inicial e ronda | Ronda de perguntas sequenciais; validar itens oficiais, Tool Control, 5S e ativos indisponíveis. | RME e segurança | Desvio ou dúvida não autoriza partida, perguntas rastreáveis. |
| OPS-07 | P1 | Preventivas por grupo | Consultar rotina proposta por ativo; aprovar templates, frequência, competência e critério. | Planner e segurança | Vincular fonte e passos vigentes por unidade. |
| OPS-09 | P0 | Validação de cada resposta | Bloquear avanço sem resposta; após desvio só registrar conhecimento existente; adicionar N/A motivado conforme rotina aprovada. | Segurança e RME | Validar cada resposta, ausência e evidência alternativa. |
| OPS-10 | P0 | NOK cria/vincula incidente | Salvar desvio no mesmo registro; integrar incidente/OS transacional com deduplicação. | TI e RME | Reenvio idempotente não fecha pendência nem duplica incidente. |
| OPS-11 | P1 | Ocorrência e histórico | Registrar ocorrência/serviço, identidade, risco, status, código, evidência; ampliar vínculo OS, impacto e revisão. | TI e RME | Persistência local e fila autorizada; aprovação e histórico. |
| OPS-13 | P0 | Handover publicado | Usar curadoria de handover existente; ampliar snapshot de pendências/OS/peças e adendos. | Liderança e TI | Registro publicado imutável e revisado. |
| OPS-14 | P1 | Recebimento de turno | Vincular recebimento a handover específico e período aprovado. | Liderança e TI | Ausência explicitada, aceite sem resolução implícita. |
| OPS-15 | P1 | Busca histórica | Integrar busca histórica com filtros de período real, origem, classe, tag e causa verificada. | TI e confiabilidade | Resultados reconciliados com eventos e acesso. |
| OPS-16 | P0 | Aprendizado supervisionado | Capturar relatos como candidatos, encaminhar revisão técnica e segurança. | Curadoria | Caso aprovado separado do VSOP, sem aprendizado automático de procedimento. |
| TRN-02 | P1 | Trilhas didáticas multimídia | Dividir trilhas existentes em fundamento, observação segura, escalonamento e avaliação; revisar fontes e mídia. | Instrutor RME | 31 trilhas e alternativa acessível; fonte e variante validadas. |
| TRN-03 | P1 | Manual autodidata e glossário | Criar glossário contextual PT/EN/IT a partir de fontes OEM autorizadas. | Instrutor e curadoria | Termos vinculados a contexto, exemplos e fonte. |
| TRN-04 | P2 | Avaliações e simulador | Ampliar avaliação guiada com perguntas específicas, feedback e progresso validado. | Instrutor | Quizzes citados e simulação claramente sintética. |
| TRN-05 | P0 | Limite da formação | Exibir requisitos de perfil e autorização em cada etapa e resultado; nenhum certificado de habilitação. | Instrutor e segurança | Teste da trilha com resposta incorreta/correta e limite explícito. |
| KPI-01 | P1 | Relatórios diário, semanal e mensal | Calcular relatórios por período aprovado e cobertura; separar fontes não sincronizadas. | Confiabilidade e liderança | Reconciliação com registros reais, nenhum indicador presumido. |
| KPI-06 | P1 | Repeat Failure | Contar incidente independente por ativo/classe e janela aprovada; deduplicar reenvios. | Confiabilidade | Teste de múltiplas fotos/observações sem inflar contador. |
| KPI-08 | P0 | Sem histórico fabricado | Manter ausência de histórico explícita e fixtures isoladas; auditar gráficos e fórmulas. | Confiabilidade | Sem números operacionais sem fonte/período/denominador. |
| TEC-01 | P1 | PWA mobile-first/HTML | Navegação de quatro destinos e links antigos; validar instalação, manifest e atualização em Android. | QA e TI | Testes físicos e offline em aparelhos autorizados. |
| TEC-02 | P0 | Offline real e cache | Limitar cache autorizado; tratar revogação, expiração, inventário e última sync. | TI e segurança | Avião/reconexão e revogação em dispositivo real. |
| TEC-03 | P0 | Fila de sync idempotente | Reusar fila cifrada e UUID; implementar reconciliação de conflitos e retries observáveis. | TI | Teste expiração, repetição, versão conflitante e falha de rede. |
| TEC-04 | P0 | Autenticação, sessão e API | Adotar provedor IAM autorizado; migrar diário para recurso e papel. | TI e segurança | SSO, IDOR, revogação e sessão comprovados. |
| TEC-05 | P0 | Banco transacional e armazenamento privado | Avaliar banco e objetos corporativos; política de retenção, chave e backup/restore. | TI | Teste de recuperação, integridade e acesso por recurso. |
| TEC-07 | P1 | GitHub/CI | Build, testes, diff explícito, branch e CI; acrescentar gate de segredos e regressão browser na CI. | Engenharia de software | Check de segurança e PWA antes de merge. |
| TEC-08 | P1 | Vercel/site privado | Preservar preview sintético; validar acesso real somente no destino corporativo aprovado. | TI e segurança | Teste rota, cache, controle de acesso e pacote. |
| TEC-15 | P1 | Monitoramento da aplicação | Instrumentar logs redigidos, falhas e desempenho com retenção aprovada. | TI | Alertas e recuperação testados, sem dados restritos. |
| TEC-16 | P1 | UX/UI e acessibilidade | Guiar interações, quatro destinos, alvos grandes e movimento reduzido; homologar 70 critérios UX. | UX e QA | Teste com técnicos, leitor de tela, luvas e dispositivos físicos. |

## Ordem de execução

1. Guia e registros sem duplicar bancos existentes; proteção contra hipótese e fonte incompatível.
2. Homologação de fontes, tag e rotina; migração do diário para autorização por recurso.
3. Validação de OS/PM, revisão e dados de turno; filas e indicadores com eventos reais.
4. Acervo multimídia e treinamento por ativo; Android, acessibilidade em campo e release.

## Critério de conclusão

Use a aceitação integral do checklist de origem e a matriz. Não alterar para PASS com base somente na existência de um botão, um trecho indexado ou uma demonstração. Não executar testes em máquina real nem enviar acervo a serviço externo sem aprovação específica.
