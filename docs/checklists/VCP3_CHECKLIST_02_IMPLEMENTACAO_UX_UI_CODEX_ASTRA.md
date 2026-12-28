# VCP3 POD-RME Assistant — Checklist de implementação UX/UI (70 diretrizes)
**28/12/2026 | Complementar à auditoria funcional 01 | Escopo: web HTML, PWA e Android/APK**

## Instrução ao Codex Astra

Avalie e implemente os 70 itens numerados sem perder funcionalidades, IDs, fontes, dados, rastreabilidade e segurança. Para cada UX-xx registrar estado (NÃO VERIFICADO/PASS/PARCIAL/FAIL/BLOQUEADO/N/A), rota/componente, arquivo:linha, dispositivo/viewport, teste, screenshot anonimizada, resultado, ação e risco. PASS exige teste/observação; N/A exige justificativa explícita. Não alterar produção, publicar, enviar telemetria corporativa, instalar dependências desnecessárias nem usar dados/credenciais reais sem autorização. Usar fixtures identificadas. Primeiro baseline, depois correções incrementais e regressão. P0 segurança/acessibilidade funcional, P1 MVP/usabilidade, P2 refinamento/futuro.

## Contexto para o design

Usuário é técnico RME, OPS ou iniciante aprendendo. Pode usar aparelho com uma mão/luvas, luz variável, ruído, pressa e rede instável, em local permitido. Priorize legibilidade, informação inequívoca, ergonomia, navegação de poucas ações e evidência documental. Nunca incentivar uso do aparelho junto a partes móveis ou durante intervenção incompatível com política local. A interface não autoriza intervenção. Interface PT-BR por padrão; mantenha linguagem técnica OEM com tradução/glossário. Use logo RME-VCP3.PNG fornecido se autorizada; preserve proporção/legibilidade. Não adotar marca FR neste projeto nem inventar identidade corporativa. Equipe Vermelha/Azul é atributo de turno, nunca sinônimo de severidade.

## Checklist 01–70 — adaptação e teste de aceite

| ID | Pri. | Implementar / verificar | Evidência de aceite |
|---|---|---|---|
| UX-01 | P1 | Pesquisa de contexto: OPS, RME iniciante/experiente, planner, supervisor, curador e aprovador | mapa de tarefas e dores por papel, conexão, dispositivo, luvas, acesso autorizado e necessidades; dados reais só se permitidos |
| UX-02 | P1 | Jornadas enxutas: entrar→turno, buscar VSOP, scan→ficha, NOK→incidente, handover | contar ações e identificar etapas removíveis; não eliminar aprovação ou segurança necessária |
| UX-03 | P1 | Performance e resiliência percebidas, lazy-load mídia, offline e erros de rede | medir build, carregamento, busca e interação em rede limitada; relatório baseline vs atual e teste avião |
| UX-04 | P1 | Padrões familiares (Jakob): abas, voltar, busca, filtros, diálogos e scanner | navegação consistente; teste real de localização sem instruções |
| UX-05 | P1 | Lei de Hick: disclosure progressivo, filtros avançados e defaults seguros | tela inicial com ações principais; default nunca OK/aprovado/modelo presumido |
| UX-06 | P1 | Validar com usuários reais autorizados | realizar tarefas com iniciantes e técnicos; se não houver participantes, BLOQUEADO e plano de teste, não inventar retorno |
| UX-07 | P1 | Protótipo rápido de fluxos completos e estados | wireframes/rotas clicáveis com dados sintéticos, validar antes de refatorar; botões sem implementação identificados como protótipo |
| UX-08 | P1 | Avaliação heurística de Nielsen | verificar 10 heurísticas (status, mundo real, controle, consistência, prevenção, reconhecimento, flexibilidade, minimalismo, erros, ajuda) por tela, registrar achados |
| UX-09 | P2 | Iteração guiada por dados | tempos/erros/feedback agregados permitidos; mapas de calor/gravações somente aprovados e redigidos; registrar baseline |
| UX-10 | P1 | Primeiro uso e demonstração de valor | tour/demo sintética opcional, sem cadastro desnecessário; dados internos exigem SSO/perfil antes de exibir |
| UX-11 | P1 | Hierarquia visual | home destaca risco/bloqueios/pendências e ação primária, ficha evidencia ativo e validade; screenshot comparativa |
| UX-12 | P1 | Proximidade e alinhamento | campos relacionados e metadados agrupados, grid alinhado em 320/375/390/768/1024 px |
| UX-13 | P1 | Agrupamento por tarefa | checklist por categoria/máquina, diagnóstico por etapas, manual em seções; evitar memória de código |
| UX-14 | P1 | Reconhecimento | nomes de ativos/VSOP visíveis, glossário, chips de filtro, identificação visual; não depender de memorizar Dxxx |
| UX-15 | P1 | Acesso em até 3 toques (meta) | home→buscar/scan, checklist, incidente/pendências em até 3 ações; documentar exceções de segurança/autenticação |
| UX-16 | P1 | Voltar previsível | navegar voltar, gesto, histórico browser/Android; manter filtro e rascunho; raiz clara |
| UX-17 | P1 | URLs e breadcrumbs de hierarquia | rotas recuperáveis, deep link respeita RBAC; sem tag/serial sensível na URL pública; breadcrumbs em hierarquia profunda |
| UX-18 | P1 | Vazio informativo | sem turno publicado/sem dados KPI/sem fonte/sem resultado/sem fotos: motivo+próxima ação, não inventar conteúdo |
| UX-19 | P1 | Busca, filtros e ordenação | ativo, família, versão, documento, código, componente, tipo, data, aprovação; persistir filtro visível, limpar facilmente |
| UX-20 | P1 | Onboarding 2–3 telas no máximo | opcional e pulável para demo; câmera/permissões no contexto e fallback manual; não pular segurança |
| UX-21 | P0 | Feedback imediato | estados processando, salvo local, sincronizado, pendente, bloqueado, falha; teste atraso e retry sem falso sucesso |
| UX-22 | P1 | Lei de Fitts | alvos grandes, primárias acessíveis, testadas com uma mão e luvas quando permitido |
| UX-23 | P0 | Prevenção de erros | validação de ativo/modelo, N/A motivo, NOK evidência, formatos flexíveis sem relaxar código literal, prevenção de duplicata |
| UX-24 | P0 | Cancelar/voltar/desfazer/refazer | rascunho reversível, undo quando seguro; publicar/registro auditado só via adendo, não exclusão oculta |
| UX-25 | P0 | Confirmação de ações destrutivas/críticas | excluir rascunho/publicar handover/revogar/alterar registro requer confirmação contextual, consequências e permissão |
| UX-26 | P1 | Validação no blur | avisos após saída de campo/submissão, acessíveis; não interromper digitação; exceção para feedback de limite claro |
| UX-27 | P1 | Limites visíveis | formatos, contador de texto, tamanho/tipo de foto, hora, unidade; mensagens antes da rejeição |
| UX-28 | P1 | Microcopy orientada à ação | “Salvar rascunho”, “Registrar NOK”, “Publicar passagem de turno”, “Abrir VSOP”; não usar OK genérico como ação de salvar |
| UX-29 | P0 | Erros acionáveis | erro identifica campo/causa e próxima ação; exemplo “Modelo não confirmado — selecionar ativo”; preservar dados digitados |
| UX-30 | P0 | Sem dark patterns | saídas claras, permissões opcionais dispensáveis, nenhuma escolha manipulada, não confundir aceitar aviso com autorização |
| UX-31 | P1 | Sistema consistente | mesmos componentes e estados em todas as rotas, desktop/PWA/APK; regressão visual |
| UX-32 | P1 | Grid de 4/8 px | escala de spacing tokenizada (ex. 4,8,12,16,24,32), exceções justificadas |
| UX-33 | P1 | Respiro | espaçamento entre seções, ações críticas isoladas, sem poluição visual |
| UX-34 | P1 | Uma ação primária por tela | ficha→consultar, checklist→registrar resposta, incidente→salvar; risco tem destaque sem competir com navegação |
| UX-35 | P1 | Raio/sombra/borda/padding tokenizados | varredura CSS/componentes; mesmas variantes, sem valores arbitrários |
| UX-36 | P0 | Safe areas e teclado | testar notch, barra inferior, teclado, rotação, viewport pequeno; CTA/campo visível, sem conteúdo crítico oculto |
| UX-37 | P1 | Modais dispensáveis | X/Cancelar/Esc, backdrop ou swipe quando seguro; preservar rascunho, confirmar perda; foco restaurado |
| UX-38 | P1 | Listas/tabelas | colunas prioritárias, sort acessível, cartões mobile, detalhe expandido; truncamento com alternativa por toque/teclado |
| UX-39 | P1 | Formulário em coluna única no mobile | grupos lógicos, labels persistentes, teclado correto, preenchimento sem scroll horizontal |
| UX-40 | P1 | Dark mode verificado | tema claro/escuro se previsto, contraste em todos os estados/fotos/diagramas; respeitar preferência, não inverter imagem técnica |
| UX-41 | P1 | Escala tipográfica 3–4 níveis | título/subtítulo/corpo/legenda com peso e hierarquia em tokens; alarmes legíveis |
| UX-42 | P1 | Corpo confortável | referência proposta corpo 16px CSS (~12pt), preferir 18–20px quando necessário, não encolher para caber; testar zoom/texto ampliado |
| UX-43 | P1 | Tokens de fonte e line-height | xs–3xl ou escala equivalente, unidades relativas; sem px arbitrário de texto em cada componente |
| UX-44 | P1 | Linhas de leitura | textos longos ~50–75 caracteres/linha em viewport amplo; mobile adapta sem scroll horizontal, tabelas técnicas com acesso completo |
| UX-45 | P0 | Contraste texto AA | texto normal mínimo 4,5:1; grande 3:1; medir pares reais em todos temas; UI não textual segue UX-48 |
| UX-46 | P0 | Rótulos críticos íntegros | OK/NOK, não verificado, bloqueado, alarme, risco, revisão, CTA legíveis a 320 px e zoom 200%; quebra de linha |
| UX-47 | P2 | Proporção de paleta | 60/30/10 como heurística, não meta matemática; neutros para fundo, cor de ação com hierarquia; não suprimir alertas |
| UX-48 | P0 | Contraste não textual | 3:1 onde necessário para identificar campos/estados/ícones; teste contra fundo adjacente |
| UX-49 | P0 | Nunca só cor | status com texto/ícone, equipe com nome, gráfico com rótulo/forma; simulação daltonismo/teste sem cor |
| UX-50 | P0 | Cores semânticas consistentes | sucesso/erro/atenção/informação/bloqueio; vermelho/azul de equipe em tokens separados |
| UX-51 | P1 | Neutros completos | escala neutra 50–900 ou equivalente, superfícies/texto/bordas contrastantes e legíveis |
| UX-52 | P1 | Tokens semânticos de cor | surface, text-primary, border-default, status-* e team-*; centralizar temas, não espalhar hex |
| UX-53 | P0 | Foco visível | tab order lógico, :focus-visible, sem obstrução, foco de modal, link skip-to-content quando aplicável |
| UX-54 | P0 | Texto ampliado e reflow | 200% zoom, dispositivo com fonte grande e 320px; nada crítico cortado; zoom permitido no meta viewport |
| UX-55 | P1 | Estados antes do default | hover/focus/active/disabled/loading/error/empty/offline/read-only/sync conflict/expired; storybook ou página de exemplos |
| UX-56 | P1 | Uso de design tokens | auditoria de cores/espaços/raios/tipografia/sombras; exceções para valores técnicos/asset documentadas |
| UX-57 | P1 | Estados assíncronos documentados | skeleton, spinner de operação breve, empty/failure/retry; indicador não bloqueia teclado, aria-live quando necessário |
| UX-58 | P1 | Variantes de botão | primário/secundário/ghost/destrutivo, ícone com label, loading/disabled; sem submit duplo |
| UX-59 | P1 | Inventário de componentes duplicados | localizar duplicatas e consolidar progressivamente; testes de regressão e compatibilidade das props |
| UX-60 | P1 | Documentação de uso | quando usar/não usar, estados, exemplos, acessibilidade e restrições de componentes |
| UX-61 | P1 | API de componentes consistente | size, variant, disabled, loading ou equivalente; contrato tipado/documentado e testes |
| UX-62 | P2 | i18n/RTL | PT-BR, termos OEM e glossário PT/EN/IT; strings externalizadas, datas/unidades locais; RTL somente se mercado exigir, N/A justificado até lá |
| UX-63 | P1 | Alvos de toque 44–48px | medir áreas clicáveis, preferir 48px para luvas; exceções documentadas com alternativa adequada |
| UX-64 | P1 | Zona do polegar | navegação inferior e ações principais ao alcance quando adequado; não ocultar risco/alerta, respeitar safe area/teclado |
| UX-65 | P0 | Espaçamento entre alvos | OK/NOK/N/A/bloqueado espacialmente distintos e sem toque acidental; testar pressão/luvas em ambiente seguro |
| UX-66 | P1 | Gestos com alternativa | swipe, zoom, long press e drag têm botão/teclado; não depender de gestos para segurança |
| UX-67 | P1 | Skeleton para conteúdo | estrutura estável sem shimmer excessivo, reduced-motion; erro/timeout real; spinner para operação curta sem estrutura previsível |
| UX-68 | P0 | Sucesso e erro verificáveis | confirmação inline/toast acessível; diferenciar salvo local de sync; alerta crítico persistente, não apenas toast efêmero |
| UX-69 | P1 | Progresso multi-etapa | checklist n de itens aplicáveis, diagnóstico/ocorrência passos, revisão pendente; não contabilizar N/A/bloqueado como OK |
| UX-70 | P0 | Testes em aparelhos reais e acessibilidade | leitor de tela (TalkBack/NVDA equivalente), teclado, fonte maior, contraste, movimento reduzido e dispositivos reais; emulados não substituem campo |

## Matriz de telas e estados do produto

| Tela | Elementos e tarefa | Estado/validação que não pode faltar |
|---|---|---|
| Login / equipe / turno | acesso, papel, seleção manual, equipe, turno vigente | sem âncora/horário ambíguo, sessão expirada, sem autorização, demo sintética |
| Home | meu turno, pendências, último handover, buscar/scan, tarefas | última sync, atrasos, bloqueio, ausência de dados, sem gráfico fabricado |
| Pesquisa | palavra, código, PN, filtro modelo/versão, resultados | histórico vs atual, fonte, offline, no match, conflito, filtro persistente |
| Ativos / scanner | catálogo com fotos, QR, seleção alternativa | câmera negada, QR desconhecido, variante não confirmada |
| Ficha da máquina | foto, identificação, risco, PM, componentes, peças, histórico | validade e permissões, manual exato, link ao original, ausência de mídia |
| VSOP / visualizador | seção, passo, revisão, página, figura e segurança | zoom, texto alternativo, original retrátil, referência ilegível/arquivada |
| Diagnóstico | sintoma/código, perguntas, evidência, fatos/hipóteses | sem fonte, divergência, escalonamento, citações, IA indisponível |
| Checklist / planner | frequência, tarefa, critério, responsável, evidência | OK/NOK/N/A/pendente/bloqueado, motivo, prazo, revisão, sem preenchimento automático |
| Incidente | registro, impacto, foto/nota autorizada, causa e OS | rascunho, conflito de sync, hipótese ≠ causa, fechamento autorizado |
| Handover | fotografia/nota permitida, pendências e próximo responsável | rascunho/publicado, adendo, recebimento, ausência anterior |
| Biblioteca de peças / elétrica / visual | filtros, foto, PN, fonte, compatibilidade | não identificado, candidato, restrito, revisão e licença |
| Academia | trilhas, vídeo/manual, quiz, glossário | legenda/transcrição permitida, link indisponível, formação não habilita |
| Relatórios | período, filtro, denominador, tabela e gráficos | sem dados/histórico, parcial, exportação restrita |
| Curadoria/admin | aprovação/revogação, acesso, revisão e lacunas | permissão de servidor, conflito, histórico imutável, motivo da alteração |
| Preferências/ajuda | idioma, tema, fonte, acessibilidade, offline | sem alterar escala/site sem papel; política de cache, suporte autorizado |

## Plano de execução e evidências

1. Capturar baseline por rota (320, 375/390, 414, 768, 1024 e desktop; Android real quando disponível); teclado, orientação landscape quando útil e safe area.
2. Definir tokens e componentes reutilizáveis com identidade VCP3 fornecida, sem impor paleta FR. Revisar contraste antes de implementar. Sugestão reversível: tema claro/escuro neutro, um destaque de ação, tokens de risco e equipe separados.
3. Corrigir P0 primeiro: segurança visual, status reais, acesso, validação, erros, foco, contraste, sem truncar, rascunhos e offline; depois otimizar navegação e consistência.
4. Executar E2E das tarefas: encontrar VSOP específico, scan e escolha manual, responder NOK/NA, registrar incidente com rascunho offline e reconexão, publicar/receber handover, consultar foto/vídeo e relatório. Medir tempo, passos, erros, recuperação, sucesso sem ajuda, acessibilidade; sem prometer melhoria antes de baseline.
5. Auditar performance com métricas e dispositivo/rede explícitos (LCP/INP/CLS quando aplicáveis, tamanho inicial JS/CSS, latência busca/sync, mídia lazy); orçamento inicial proposto para discussão, não meta validada: LCP 2,5s, INP 200ms, CLS 0,1 em cenário medido representativo. Não sacrificar segurança, acessibilidade ou funcionalidade por score.
6. Testes manuais: zoom/reflow, leitor de tela, teclado, toque com luva em ambiente seguro, modo claro/escuro, sem cor, movimento reduzido, câmera negada, rede ausente, sessão expirada, teclado virtual, mudança de orientação, recuperação de erro, deep links e back.
7. Gerar UX_AUDIT_MATRIX.json (70 IDs sem exceção), SCREEN_INVENTORY.md, DESIGN_TOKENS.md, COMPONENT_INVENTORY.md, ACCESSIBILITY_REPORT.md, PERFORMANCE_BASELINE.md, USABILITY_TESTS.md e relatório final de alterações/testes. Screenshots apenas sintéticas ou autorizadas/redigidas. PASS crítico exige prova; usuário real/aparelho ausente fica BLOQUEADO, não PASS.
8. Não usar regras dos 70 itens como dogmas: três toques e proporção 60/30/10 são metas/heurísticas; confirmação e etapas de autorização prevalecem; navegação curta não remove segurança; undo de eventos auditados é adendo; skeleton não é obrigação em toda espera; RTL só se aplicável. Os critérios adicionais de interface são propostas de implementação, não políticas corporativas.

## Critério final de entrega

Todos UX-01 a UX-70 possuem evidência ou lacuna justificada. Nenhum bloqueador P0 aberto para liberação operacional. App funciona em viewport pequeno, offline conforme escopo e sem dados internos expostos. Estados de risco, revisão, erro e sincronização são inequívocos. O Astra deve entregar relatório e diff, não apenas um design bonito ou capturas de tela. Não declarar aprovação oficial sem revisão RME/segurança autorizada.
