# Manutenção e auditoria de erro simples — 30/12/2026

## Inventário e mudança
Base de partida: main 7efd80adda57574b4b7c8943407fca83a967c6e0. O catálogo existente contém 75 propostas de rotina (45 PM e 30 rondas/revisões) e 89 hipóteses de falha. Foram consultados o catálogo e a auditoria técnica anexa de oito ativos (não acrescentada ao Git); não foi importado nenhum parâmetro, instrução, intervalo ou código novo. A seleção do turno, os documentos e os registros v1 foram preservados.

| Requisito | Antes | Alteração | Lacuna |
|---|---|---|---|
| OPS-07 — preventivas | catálogo não exposto na interface | Centro Manutenção, filtros e IDs de propostas, frequência de origem, referência e link de seção, relato vinculado | aprovação de plano por ativo físico e revisão/cronograma |
| OPS-06 — ronda | três perguntas, diário | modo Ronda preservado; registros por 17 famílias | homologação da ronda local |
| OPS-10 — incidente | desvio da ronda ou novo erro | formulário simples com categoria, risco/dúvida, situação, descrição e evidências opcionais | escalonamento formal e integração com OS |
| OPS-11 — histórico | relato e foto com código | registro estruturado opcional `audit`: error/service, categoria, risco, resultado relatado, ID candidato; autor, ativo, turno, hora, código e fonte preservados | revisão humana, controle de versão/aprovador por recurso, OS |
| OPS-18 — recorrência | código por ativo | código (normalizado a maiúsculas) ou categoria sem código, por família e tag e sem misturar serviços | dados reais homologados e análise de causas |

## Regras operacionais
- Nove categorias administrativas de serviço e onze categorias de erro são taxonomia de registro, não instruções nem significado de alarmes.
- Nenhuma foto ou identificação de código é necessária para registrar uma situação de risco. O campo de fonte é opcional nos novos modos; sem fonte, registra observação direta não confirmada. A descrição e a identificação do ativo são obrigatórias.
- O usuário pode selecionar um sintoma do catálogo existente; sua descrição não comprova causa nem aplicabilidade. Os links levam à fonte ou hipótese, não autorizam trabalho.
- A categoria de erro sem código conta somente outros erros sem código com mesma família, tag e categoria; a contagem não demonstra reincidência causal. Registros de serviço não entram nas contagens de erro. Não há MTBF/MTTR inferido.
- A rotina proposta tem frequência de origem, não agendamento aprovado. A referência de outra família/histórica é excluída; as fontes existentes preservam IDs, revisões e datas. O servidor também rejeita proposta de família diferente ou ID inexistente, sem descartar a fila do operador.
- Todos os registros continuam `review=PENDENTE`, inclusive correções relatadas. Não há liberação automática, execução, condição segura ou decisão de LOTO.
- O diário local continua no navegador, com exportação. No piloto privado o mesmo envelope v1 admite o campo opcional audit, autenticação preexistente, fila cifrada, armazenamento transacional e consulta. Não há migração destrutiva ou integração nova com serviço externo.
- Para versões instaladas: atualizar frontend e o servidor privado na mesma janela de manutenção; versões antigas do servidor podem rejeitar o campo audit, preservando o envio pendente. Faça backup e mantenha os registros originais. Em rollback, não apagar fila ou banco.

## Validação
- `npm run build` (TypeScript, Vite, service worker).
- `npm test`: 15 testes descobertos, 14 passaram e 1 pulado (acervo binário privado ausente).
- `tests/technical_browser.py`: Chromium com snapshot local do catálogo real, sem mídia binária; 320/390/1440, filtro de rotina, fonte, registro de serviço, dois erros sem foto/código, reload e contagem; também cobertura anterior.
- `tests/shift_browser.py` e `tests/team_browser.py`: Chromium em loopback com fixture local `tests/build_browser_fixture.py` (requer site/ ausente; nunca distribuir a fixture). Ronda offline, fotos, exportação, registro estruturado, sincronização entre turnos, fila isolada, revogação. O backend rejeita estado de liberação e categoria inválida.
- Não executada restauração de todos os objetos binários de produção, validação em dispositivo físico, rede corporativa ou execução industrial. Nenhum documento privado novo ou relato real publicado.
- A matriz permanente conserva os 182 IDs (176 originais + 6 extensões), sem promover os critérios acima a PASS. O próximo passo é aprovar planos por tag, definir escopo e critérios documentais, integrar avaliação de evidências e revisão por responsável e ligar à OS homologada.

Acesso: Início → Manutenção / Auditar erro simples, ficha de máquina ou aba Manutenção. No navegador estático, dados de serviço/erro ficam no aparelho; armazenamento compartilhado exige o piloto privado autorizado.
