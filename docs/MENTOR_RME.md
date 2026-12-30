# Mentor RME — execução incremental da visão sênior (30/12/2026)

## Decisão de arquitetura

Base: main 060232a2644d3070b9c4e0ab5361e7c5d8dcebde. A proposta anterior de 20 módulos foi reconciliada com o blueprint anexo “PROMPT DE EXECUÇÃO — VCP3 POD-RME KNOWLEDGE ENGINE” (Pasted text(3).txt, SHA-256 2b4b7a2bc0b343af7c41f47d30863f3af63b44b89db98e3f310dae32fc04d082). Desenvolvimento incremental sobre React/TypeScript/Vite, PWA, API/diário Python existente. **Não migrar para Next.js/PostgreSQL sem evidência de necessidade e desenho de migração.** Os valores, tempos, códigos, localizações, nomes de aprovadores, resultados e casos de exemplo do blueprint não são fonte OEM nem registros reais; foram deliberadamente excluídos. Nenhum anexo técnico novo em Git.

## Entrega fase 1/2

| Requisito | Implementação | Limite / próxima etapa |
|---|---|---|
| OPS-04 jornada | Cinco atalhos por turno, consulta explícita da contagem histórica local, passagem por ativo | Sem dados de operação em tempo real, agenda, escala ou status de máquina |
| OPS-07 / TRN-03 playbooks | 75 propostas recuperadas do catálogo existente; IDs PB+ID original; leitura rápida, guiada (consulta em três etapas) e estudo com razão, critério candidato e fonte | Passos são preparação documental, não instruções de intervenção. Revisar critérios, sequência, variantes e autorizações no site |
| DIA-03 / DIA-05 | Triagem condicional sem intervenção: risco/dúvida interrompe, identificação, padrão observado, código literal e hipóteses da mesma família; narrativa dos porquês | Sem resultados diagnósticos automáticos, testes físicos, confiança numérica ou causa confirmada |
| OPS-16 | Captura de lições: percepção, sinal, hipótese inicial, descarte, evidência, ação relatada, verificação, porquês, melhoria, prevenção, erro de raciocínio; foto opcional | Rascunho pendente e autoria declarada; aprovação, mídia multimodal e material educativo validado pendentes |
| OPS-13 / OPS-14 | Passagem de turno: rascunho por ativo, período, pendências, ações, próximos donos, IDs de evidência | Não é publicação, notificação, envio, recebimento ou aceite |
| KPI-08 | Golden Baseline: coleta contextualizada de parâmetro, leitura, unidade, instrumento/contexto e fonte | Nenhum limite, alerta quantitativo, aprovação ou comparação operacional inferido |
| KPI-01 / KPI-06 | Análise de relatos com filtros por família, equipe e dia (fuso indicado), distribuição por categoria e grupos repetidos | Somente diário do navegador, não MTBF/MTTR, disponibilidade, PM compliance nem causa comum |

A rota Mentor é acessível pelo início, navbar, ficha e cada rotina de manutenção. Os 17 grupos do catálogo continuam disponíveis; sem mídia adicional inventada. Referências de playbooks excluem histórico, item revogado e outras famílias; o cartão existente verifica o trecho sob demanda. O rascunho vincula ID, revisão/data/hash documental quando escolhidos, ID de proposta e hipótese da própria família. A falta de fonte é explícita. A base publicada permanece inalterada.

## Modelo de dados e privacidade

`vcp3.mentor-draft.v1`: UUID, time ISO, tipo lesson/baseline/handover, família, tag, autor declarado, equipe, estado invariável PENDENTE, fonte opcional identificada, IDs relacionados, campos específicos, foto opcional JPEG/PNG/WebP até 6 MB. IndexedDB separado (`vcp3-mentor-v1`, store drafts), append-only pela interface; origem local, não criptografia corporativa nem controle de acesso multiusuário. A leitura/escrita exige ação explícita e concordância de dispositivo autorizado, e a exportação JSON com foto é somente por clique do usuário. Limpar dados do navegador apaga rascunhos; exportar e gerenciar retenção somente em local autorizado. Não altera a base RAG, nem o diário existente, nem as permissões do piloto. No piloto autenticado, o acesso local ao novo store fica bloqueado até uma API com escopo por recurso ser homologada. Sem envio a provedores de IA ou integração externa. A seleção BLUE/RED não é autenticação.

O modelo de playbook é derivado do catálogo, não reedição de documentos; o estado de validação é conservador mesmo quando uma fonte existe. O progresso é de leitura, não de execução. Não existe botão de fechar uma OS, aprovar procedimento, liberar máquina nem alterar parâmetros.

## Consolidação dos 20 módulos (estado desta entrega)

| Domínio / módulos | Estado | Evolução prevista |
|---|---|---|
| Operação — 01 Shift Control, 02 Daily Routine | PARCIAL | Turnos e diário anteriores + jornada e rascunho; recebimento autenticado, escala, planner |
| Máquinas — 03 Anatomy, 04 Smart Troubleshooting, 05 Error Encyclopedia | PARCIAL | Ficha visual e catálogo anteriores + triagem; hotspots e localização só com imagens verificadas |
| Manutenção — 06 Maintenance, 07 Playbooks, 08 Safety, 09 Commissioning | PARCIAL | Catálogo e registros anteriores; novo playbook de consulta; revisão por ativo, critérios e OS |
| Especialidades — 10 Electrical, 11 Mechanical, 12 Pneumatic, 13 Parts | PARCIAL | Documentos e componentes já catalogados; diagramas, variantes e compatibilidade OEM pendentes |
| Confiabilidade — 14 Baseline, 15 Analytics, 16 RCA | PARCIAL | Rascunhos de medições, distribuição de relatos e porquês; séries aprovadas, FMEA, RCA, tempos e medidas validados |
| Conhecimento — 17 Senior Knowledge, 18 Academy, 19 Technical AI, 20 Continuous Improvement | PARCIAL | Lição local, fontes e trilhas anteriores; autorização de curadoria e RAG multimodal, aprovação e publicação pendentes |

## Aceite, governança e rollback

Build e testes de regressão locais; execução e resultados em PROJECT_STATUS. O ensaio Mentor usa catálogo existente e dados sintéticos de formulário em loopback, sem executar tarefas industriais. Verifica leitura de fonte, estados, bloqueio de triagem, persistência, exportação, offline e filtros; nenhuma fotografia ou caso real é publicado. Critérios de tempo em 3G, 1000 usuários, WCAG AA, 80% cobertura, backup e homologação em campo permanecem NÃO VERIFICADOS/BLOQUEADOS, não aprovados por existir uma tela. Os 182 IDs da matriz são preservados. Para rollback, preservar ambos os stores locais (mentor e diário) e código anterior; não limpar dados ou banco. A API atual não sofreu mudança incompatível.

**Próxima entrega indicada:** endpoint privado de rascunhos e revisão humana por recurso com autenticação existente, desenho de aprovação independente, passagem de turno publicada/recebida e planos por tag/documento homologados. Curadoria visual e critérios de segurança com responsáveis autorizados em paralelo.
