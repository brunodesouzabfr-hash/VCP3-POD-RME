# Proposta de produto e arquitetura

[Relatório](README.md) · [Referências](CATALOGO.md) · [Testes](QA.md)

## Mapa dos 13 módulos e jornadas

O contexto compartilhado contém família, ativo, variante, revisão e permissões. Trocar de máquina invalida hipóteses anteriores. A coluna central descreve evidência parcial ou lacuna da versão estudada. A última coluna define o próximo ensaio, sem alegar funcionalidade pronta.

Domínio e módulo | Ponto de partida | Caminho proposto e como avaliar
---|---|---
Máquinas · Knowledge | PARCIAL · SearchPage, DocumentPage | Código → resultado → trecho. Manter revisão, data, página ou seção e volta ao filtro. Medir abertura da fonte correta em até três toques.
Máquinas · Visual | PARCIAL · Gallery, MediaView, mapa conceitual | Foto → número ou linha → ficha. Medir erros de identificação e paridade de foco.
Máquinas · Parts | PARCIAL · ComponentPage | Componente → PN → variante. Bloquear compatibilidade sem BOM aplicável. Conferir duas variantes próximas.
Máquinas · Electrical | BLOQUEADO · validação de esquema específico pendente | Ativo → revisão → folha e referência cruzada. Mostrar lacuna se faltar autorização ou folha válida.
Diagnóstico · Solution | PARCIAL · Assistant e AlarmPage | Sintoma ou alarme → evidência → hipótese → fonte. Medir abstenção diante de código ambíguo.
Diagnóstico · Failure | PARCIAL · FailurePage, histórico transacional não demonstrado | Observação → caso → revisão → solução validada. Separar relato, hipótese e conclusão. Testar duplicidade.
Operação · Maintenance | NÃO VERIFICADO · ciclo completo de OS | Tarefa → ativo → plano vigente → registro. Cronometrar abertura separadamente da execução.
Operação · Audit | NÃO VERIFICADO · Daily, Failure e PM | Ronda → item → não conformidade → evidência autorizada, severidade, ação e responsável. Se foto vedada, registrar impedimento e escalar, sem concluir como conforme.
Operação · Shift Control | NÃO VERIFICADO · recebimento entre turnos | Iniciar → pendências → repasse → aceite. Contar itens perdidos e reenvios.
Evolução · Reliability | BLOQUEADO · sem série operacional validada no demo | Pareto → família → casos e período. Conferir eventos sobrepostos, duração observada, exposição e exclusões antes de MTTR ou MTBF. Ausência de dados não vale zero.
Evolução · Training | PARCIAL · TrainingList e Lesson | Iniciante → função → reconhecer na foto → explicação do erro → revisão. Avaliar retenção posterior, sem emitir habilitação.
Evolução · Backlog | PARCIAL · filtro na branch feature | Buscar ID → origem → teste → decisão por Git. Medir divergência entre matriz e aplicativo.
Transversal · AI Technical Assistant | NÃO VERIFICADO · busca local não comprova IA multimodal | Pergunta com ativo → evidências → abrir citação ou registrar lacuna. Testar contradição, trecho removido e mistura de modelos.

**Jornada sem rede** · Salvos → cópias locais → revisão e horário → abrir texto permitido. Indicar indisponibilidade de mídia, expiração e último contato com servidor em campos distintos. Retomar sem perda e testar a política de revogação.

## Cinco wireframes de baixa fidelidade

```text
01 INÍCIO                         02 MÁQUINA
[Menu] Turno  [Rede] [Tema]       [Voltar] Modelo / variante
DEMO · uso ilustrativo            [Segurança] [Revisão]
[Equipamento, erro ou VSOP]       [Foto autorizada   + / −]
[VSOPs] [Falha] [Turno]           [01 • nome] [02 • nome]
[Máquinas] [Auditoria]            Função | Falhas | VSOPs
Pendências (3) · Ver todas        [Peça] [Esquema] [Treinar]
Início Busca QR Falha Salvos      [Fonte] [Consultar no contexto]

03 DIAGNÓSTICO                    04 ASSISTENTE
[Voltar] 2/4 · Ativo              [Modelo ×] [Revisão] [Fonte]
[Restrições e escalonamento]      [Pergunta                 ]
Qual código foi observado?        Resumo · restrições
[Código] [Não sei]                Evidência | hipótese | falta
[Anexar evidência permitida]      [Documento › página › trecho]
[Escalar] [Continuar]             [Registrar lacuna]

05 AUDITORIA
[Tipo] Ativo · item n/total
[Pergunta do roteiro vigente]
[Conforme] [Não conforme] [N/A]
  Se não conforme → evidência, severidade,
  ação, responsável e prazo
[Salvar rascunho] [Próximo]
```

**Navegação** · A especificação RME-004 prevalece sobre a alternativa com Máquinas e Mais. Acesso a Máquinas no início e no menu. QR significa Escanear. Até existir leitura validada, manter acesso manual. No desktop, lateral de 240 px recolhível a 64 px, quatro domínios, seis atalhos de equipamento, Ctrl+K, caminho clicável e painéis 65/35 para imagem e fonte. No celular, a lista permanece ao alcance sem arrastar um painel. Busca e contexto persistem ao voltar. Não mostrar turno, status do ativo ou botão de ação fictícios.

**Sistema visual proposto** · Grade de 4/8 px, margem de 16, corpo 16/24, metadados 12/18, subtítulo 20/28, título 24/32. Superfície clara #FFFFFF com tinta #102B36, escura #102B36 com texto #F6F8FA. Âmbar para atenção, vermelho para bloqueio e verde apenas para confirmação acompanhados de ícone e texto. Medir contraste AA em cada estado. Alvos 48 px, navegação 52, ação principal 56 e intervalo 8. Foco visível, rótulo acessível, áreas seguras, teclado sem sobreposição, sem depender de gesto, áudio ou cor. Uma única chamada de busca. Entrada dispensável com movimento reduzido. Carregando, vazio, erro recuperável, desatualizado e salvo devem ter mensagens distintas.

## Componentes e decisões de engenharia

Preservar React, TypeScript, Vite e API Python de leitura. Reusar Find, GroupSelect, DocRow, Refs, MachineCard, MediaCard, Notice, Empty e Loading. Extrair componentes de pin/lista com uma seleção, cartão de fonte com validade, progresso de etapa e indicação de sincronização. Não transformar o snapshot HTML em cliente de escrita.

- [openseadragon/openseadragon](https://github.com/openseadragon/openseadragon) · BSD-3-Clause · Zoom em mosaicos somente para figuras grandes
- [mozilla/pdf.js](https://github.com/mozilla/pdf.js) · Apache-2.0 · Página precisa e camada textual
- [naptha/tesseract.js](https://github.com/naptha/tesseract.js) · Apache-2.0 · OCR em worker com revisão de códigos
- [mrdoob/three.js](https://github.com/mrdoob/three.js) · MIT · CAD convertido sob demanda com alternativa 2D
- [xyflow/xyflow](https://github.com/xyflow/xyflow) · MIT · Diagrama navegável com lista textual paralela
- [zxing-js/browser](https://github.com/zxing-js/browser) · MIT · QR após detecção de suporte e consentimento
- [dexie/Dexie.js](https://github.com/dexie/Dexie.js) · Apache-2.0 · Migrações IndexedDB se a camada atual se tornar insuficiente
- [ionic-team/capacitor](https://github.com/ionic-team/capacitor) · MIT · Android apenas se a PWA falhar em requisito medido
- [dequelabs/axe-core](https://github.com/dequelabs/axe-core) · MPL-2.0 · Verificação automatizada mais leitor de tela
- [pgvector/pgvector](https://github.com/pgvector/pgvector) · NOASSERTION · Busca híbrida privada apenas após comparar com lexical
- [BookStackApp/BookStack](https://github.com/BookStackApp/BookStack) · MIT · Referência de hierarquia, verificar repositório atual
- [InvenTree/InvenTree](https://github.com/InvenTree/InvenTree) · MIT · Referência para PN e estoque
- [getodk/collect](https://github.com/getodk/collect) · NOASSERTION · Retomada de formulários Android
- [grafana/grafana](https://github.com/grafana/grafana) · AGPL-3.0 · Painel separado sujeito a análise de licença
- [moodle/moodle](https://github.com/moodle/moodle) · GPL-3.0 · Referência de ramificação, evitar acoplamento inicial

Metadados de licença do GitHub são triagem. NOASSERTION exige leitura do arquivo de licença. Verificar versão, dependências, obrigações e custo de suporte antes de incorporar. [BarcodeDetector](https://developer.mozilla.org/en-US/docs/Web/API/BarcodeDetector) exige teste de disponibilidade. CSS e SVG bastam para a introdução. Carregar OCR, PDF e 3D sob demanda e medir tempo, memória e tráfego no Android alvo.

**Sequência de dados** · Manter pesquisa lexical como controle. Avaliar recuperação por família, variante, revisão e vigência antes de reordenar trechos. Medir acerto entre os cinco primeiros, exatidão da citação e abstenção em perguntas sem resposta. Nenhum percentual de confiança sem calibração. Grafo inicial por IDs e arestas documentadas. Mostrar o trecho original, termo OEM e explicação PT-BR. Histórico não substitui procedimento. Requisitos LOTO, EPI, PTW e HRO dependem da fonte aplicável e de autorização local. Sem orientação de intervenção pelo app.

Para escrita, serviço separado com autenticação, perfis, trilha de alterações, fila idempotente e resolução explícita de conflitos. Vercel restrita à demo sintética. AWS Quick e Claude dependem de aprovação, delimitação de dados, retenção e validação de custo. Não enviar acervo. Priorizar piloto de baixo custo com foto e lista antes de CAD, sincronização e IA externa.

**Experimentos específicos** · Comparador de revisão que destaca pins sem fonte após troca de manual. Modo “não identifiquei” que registra uma lacuna sem sugerir peça. Exercício inverso em que o técnico parte de uma citação e identifica a figura correspondente. Medir erros de variante, lacunas resolvidas e retenção após revisão.
