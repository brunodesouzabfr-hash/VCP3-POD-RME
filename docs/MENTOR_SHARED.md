# Mentor RME compartilhado — piloto privado / 30-12-2026

Base: main 5db28b4b726e3e787b4ce32ce60b2a0f9e18e6ee. Evolução incremental de MENTOR_RME.md e do diário privado existente, sem migrar stack, modificar documentos operacionais ou copiar rascunhos locais. A aba **Mentor → Equipe** abre o fluxo na rota `#/mentor/all/shared`. Na edição pública ela informa o limite, sem chamar API. Somente o servidor privado em `operations/` atende os novos endpoints. Não foi implantado em rede corporativa.

## O que funciona

| Fluxo | Implementação | Pendente |
|---|---|---|
| Acesso | Chave individual vigente do piloto; concessões explícitas por conta + família + tag exata; leitura e direitos de enviar, revisar e receber separados. Sem escopo por padrão. | SSO/IAM institucional, múltiplos sites, revisão formal de permissões, identidade de administradores e hardening da infraestrutura. O diário legado mantém seu modelo de autorização anterior; a nova proteção não o transforma em ambiente corporativo. |
| Lições e Baseline | Registro autenticado, fonte/hash/ID, estado inicial pendente, foto opcional e histórico; revisão por outra conta. | Validação local de modelo, parâmetros e eficácia; caso oficial publicado, visibilidade por papel de segurança e conteúdo homologado. |
| Curadoria de playbook | Registro por tag + proposta + documento exato, critérios, aplicabilidade, competência, segurança, referência de autoridade externa e evidências. Revisão ou devolução independente. | Cada procedimento/frequência e revisão precisa ser conferido por responsável autorizado. Nenhuma rotina foi homologada automaticamente. |
| Passagem de turno | Relato compartilhado e imutável no app; revisão por conta distinta e recebimento explícito por conta com direito correspondente. Datas e autores no histórico. | Seleção do último turno anterior homologado, escala, destinatário nominal/roteamento, adendos, notificação, SLA e CMMS. Recebimento não resolve pendências. Turno BLUE/RED é metadado declarado, não autorização. |
| Planner PM | Proposta com fonte e playbook, justificativa, âncora e periodicidade declaradas, critérios, competência e segurança. Prévia só após revisão independente e vínculo atual. Usa scheduler existente: mês civil distinto de quatro semanas; IDs de vencimento estáveis e limite de 366 dias. | Plano vigente, execução, turnos/ciclos/condição, calendário agregado, associação de OS e decisões de manutenção autorizadas. Não gera OS, não agenda execução e não libera máquina. |

## Governança técnica

- SQLite no mesmo volume privado do piloto, três tabelas novas (`mentor_grants`, `mentor_records`, `mentor_events`), criação aditiva, sem apagar ou converter registros. Backup existente inclui as tabelas; restore testado em cópia sintética. SQLite não é banco corporativo homologado; criptografia em repouso, retenção e armazenamento de mídia sob política institucional ainda necessários.
- Autor, data de recebimento e revisão definidos pelo servidor. Data do relato e turno são declarados pelo usuário. Os registros não têm endpoint de edição/exclusão; revisão/devolução/recebimento são eventos com UUID idempotente, justificativa, autor e timestamp, em transação. Há trilha de concessão, revogação, criação, leitura, revisão e prévia na tabela audit. Não confundir append-only na API com imutabilidade contra administrador de banco. Operador do CLI deve ser administrado pela TI; auditoria de grant identifica conta afetada, não prova identidade do administrador.
- Estado: PENDENTE → REVISADO ou DEVOLVIDO; somente passagem revisada pode receber evento RECEBIDO. Nenhum desses estados significa VALIDADA LOCALMENTE, CONCLUÍDA, VIGENTE ou LIBERADA. Devolutiva preserva original; novo registro deve referenciá-lo, ainda sem vínculo relacional de substituição.
- Referências são verificadas server-side contra o catálogo da instalação: família, ID, revisão, data, hash e não revogação/arquivo; playbook e hipótese só da família. Escopo por tag concedido não atesta identificação física ou vigência. Mudança da referência aparece como lacuna histórica e bloqueia revisão positiva/prévia. A revisão não confirma causa nem habilitação.
- Foto JPEG/PNG/WebP, opcional, até 6 MB, validação de formato/dimensões e hash; leitura explícita no detalhe. O navegador não mantém cópia offline privada do Mentor, não salva token, não chama IA/CMMS externos. Retorno HTTP no-store; o SW whitelist não armazena API. Queda de rede encerra a sessão; confirmação incerta permite reenvio com o mesmo ID enquanto a sessão está ativa. Após perder sessão, conferir histórico antes de novo envio. Não confundir com outbox cifrada do diário legado. Sincronização offline privada do Mentor ainda pendente.
- Nenhum dado ou usuário de produção foi criado, nenhum compartilhamento corporativo ativado. Fixtures de testes são sintéticas e temporárias.

## Administração local (somente após autorização da TI/site)

O serviço existente deve ser operado em loopback atrás de gateway HTTPS aprovado (não expor porta nem usar Vercel pública para dados). Use volume privado com permissões restritas e contas existentes. Exemplo sintético com placeholders — **não executar com equipamentos reais sem verificação e autorização**:

```sh
python -m operations --db /volume-privado/diario.sqlite mentor-grant LOGIN VAREO TAG --write
python -m operations --db /volume-privado/diario.sqlite mentor-grant REVISOR VAREO TAG --review
python -m operations --db /volume-privado/diario.sqlite mentor-grant RECEBEDOR VAREO TAG --receive
python -m operations --db /volume-privado/diario.sqlite mentor-grant CONSULTA VAREO TAG
python -m operations --db /volume-privado/diario.sqlite mentor-revoke LOGIN VAREO TAG
```

Cada grant substitui as capacidades daquele escopo exato; ausência de flags = somente leitura. Mutação demanda papel técnico e capacidade específica; conta consulta permanece leitura mesmo após troca de papel. Revogação de escopo é independente de revogação/rotação da credencial. Não há wildcard. Nenhum acesso é concedido pela interface pública, cor de turno ou conhecimento do UUID.

## Contrato privado (separado do MCP/read-only)

Prefixo `/rme/v1/mentor/`. Bearer individual, mesma origem, HTTPS em produção; respostas `private, no-store`. Não divulgar chave, foto ou relato em logs.

| Método / recurso | Entrada / função |
|---|---|
| GET scopes | Identidade, expiração e capacidades exatas, sem chave da fila do diário |
| GET records | family, asset, kind e cursor before; 25 registros/página, sem bytes da mídia |
| GET detail | id UUID; escopo rechecado, foto com hash, acesso auditado |
| POST records | schema vcp3.mentor-shared.v1, UUID, createdAt, kind, family, asset, team, source, relatedPlaybook, relatedFailure, fields, photo opcional/null. Autor não é aceito no payload. Estado é controlado pelo servidor. |
| POST events | UUID, record UUID, action review/return/receive, note; repetição idêntica é idempotente, conflito 409 |
| GET preview | id UUID de plano revisado, through YYYY-MM-DD limitado à âncora + 366 dias; propostas pendentes determinísticas |

Testes: `tests/test_mentor.py` (isolamento entre ativos e papéis, revogação, referências, revisão independente, recebimento, idempotência concorrente, foto, paginação, backup/restauração, vencimentos); `tests/mentor_shared_browser.py` (loopback, interface real, autorização e cache, três viewports, foto, revisão independente, handover, calendário, perda de rede, revogação). Não representa pen-test, homologação de campo ou aprovação de TI. Ver PROJECT_STATUS.md.

## Rollback e continuidade

Backup privado antes de atualizar o piloto. Reverter somente código em nova revisão Git, não remover tabelas, dados, grants ou histórico. A API e as tabelas anteriores não são migradas. Se o servidor for revertido, os dados do Mentor ficam inacessíveis até reativar a versão; preservar base e backup conforme política local. Não limpar IndexedDB nem restaurar backup sobre registros novos sem reconciliação autorizada.

Prioridade seguinte: reforçar autorização do diário legado, integrar escala e recibos a períodos reais, fluxo de substituição/adendo, fila cifrada Mentor por conta + revalidação de escopo, filtros históricos e indicadores sobre registros validados, catálogo de mídia/OEM com curadoria. Bloqueadores operacionais: aprovação TI/site, identidade, volume e política de segurança/retenção.
