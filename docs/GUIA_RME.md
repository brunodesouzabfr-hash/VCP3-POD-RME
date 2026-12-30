# Guia RME — jornada por objetivo
Base de desenvolvimento: main 0ff07bccaf8c01eca2fedc359030ea831d0b0774. Não há reconstrução do app, migração destrutiva, alteração de esquema de diário ou publicação de fonte privada nesta entrega.

## Decisões
- Quatro destinos permanentes: Início, Busca, Escanear e Mais. Desktop no topo, mobile junto ao polegar. As 19 rotas anteriores continuam disponíveis no menu agrupado, por link direto e, para catálogo completo, em `#/library`.
- Início: cinco objetivos com instrução contextual, escolha de família e somente a etapa necessária. Ronda e registro usam controles de toque para classificação, risco, situação e respostas. Escrita limitada ao que não pode ser inferido com segurança (tag, autoria, descrição, código literal opcional, evidência e período quando necessário). Reuso de tag e autor apenas por confirmação na mesma sessão/carregamento, em modo local.
- O guia de diagnóstico pergunta risco inicialmente. Risco/dúvida interrompe consulta de intervenção. Hipótese é apresentada como hipótese; o próximo passo é consultar a referência da mesma família, não uma instrução gerada. Documento histórico, revogado ou incompatível é excluído e o trecho carregado é comparado com ID/hash do catálogo. Ausência de fonte termina em lacuna/escalonamento. Nenhuma inferência de causa, aprovação de PM ou liberação de partida.
- Rotinas são propostas, não planos/OS autorizados. As evidências e revisão permanecem no diário existente (`Entry v1`): IndexedDB local ou fila cifrada do piloto privado (mesma autenticação e permissões legadas; não representa SSO/RBAC completo). Foto é opcional, importante para relatar perigo sem impedimento. Nenhum registro é automaticamente dado como aprovado.
- Handover local cria rascunho no armazenamento Mentor existente, sem envio/recebimento automático. Modo privado abre o fluxo de curadoria por recurso já existente; preserva autenticação.
- Estudo em quatro etapas e feedback. Não habilita, certifica nem autoriza operação. O scanner consulta cadastro exato, rejeita desconhecidos/ambíguos e oferece seleção da família e confirmação da identidade física.
- Paleta, identidade e abertura existentes preservadas; uma navegação sem carrossel horizontal, alvos de 48–60px e respeito a movimento reduzido.

## Aceite executado
- `npm run build` — TypeScript, Vite e service worker concluídos.
- `npm test` — 20 testes, 1 ignorado (pré-requisito de acervo), 19 sem falha.
- `CHROMIUM_PATH=… python tests/guided_browser.py` — aprovado no Chromium com fixture em loopback: quatro destinos, 320×640, 360×640, 390×844, 1440×960, ronda com desvio e sem desvio, registro sem foto, reuso explícito de identidade, histórico persistido, hipótese e fonte/lacuna, serviço, handover local, QR desconhecido e seleção manual, quiz com resposta incorreta/correta, limite de habilitação.
- Testes não representam uso em equipamento, câmera física, luvas, acessibilidade assistiva, revisão de segurança ou homologação das fontes e dados locais; não aplicar instruções ao equipamento sem processo institucional.
- A jornada privada mantém a autorização legada do diário (escopo ainda amplo). Não publicar conteúdo operacional, não migrar permissões implicitamente. O handover privado continua no formulário existente; simplificação integral deste fluxo requer testes de autorização.
- Matriz original: 106 critérios técnicos (68 parciais no commit base), 70 UX e 6 extensões. RESOLUCAO_68.md/json cobre todos os 68 individualmente, mesmo o critério TRN-05 concluído. A matriz atualizada registra evidências incrementais e decisões restantes; PASS não depende só de tela.

## Rollback
Reverter o commit/PR desta onda de código e configuração de auditoria; o diário Entry v1 e o rascunho Mentor v1 são preservados e legíveis pelas rotas anteriores. Não apagar IndexedDB, banco, fila, anexos ou acervo. Nenhum deploy manual.
