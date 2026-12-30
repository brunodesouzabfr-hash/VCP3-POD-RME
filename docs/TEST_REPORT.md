# Relatório de verificações

Execução local em `/workspace/VCP3-POD-RME`; sem upload de documentos. Os resultados comprovam somente os caminhos descritos.

| Ensaio | Resultado | Evidência |
|---|---|---|
| TypeScript + build Vite + geração do service worker | PASS | `npm run build`; 1.585 módulos; JS 246,74 kB (76,14 kB gzip), CSS 15,77 kB. |
| Testes unitários e HTTP | PASS | `python3 -m unittest discover -s tests`; 10 testes; inclui ingestão, integridade, controle do token, range de mídia e reprodução de MP4 sintetizado no teste. |
| Navegador Chromium | PASS | `python3 tests/browser.py`; busca, documento original, favorito, galeria, zoom, diagnóstico, alarme, trilha, mapa, viewport móvel, tema e cópia offline. |
| MCP local | PASS anterior | Inicialização stdio, listagem de ferramentas e recuperação local de D002; conferir histórico técnico em `PROJECT_STATUS.md`. |
| Geração da matriz | PASS | `python3 scripts/audit_matrix.py`; valida 106 itens técnicos e 70 UX. |
| Deploy e CI remota | NÃO EXECUTADO | Fora do escopo autorizado; nenhum serviço conectado. |

## Limites de cobertura

- O ensaio de navegador cobre o fluxo automatizado existente. Não representa todos os critérios nem todas as combinações de tela.
- Foi verificado viewport móvel de 390 px e desktop de 1440 px. Não houve execução sistemática em aparelho físico, 320/375/768/1024 px, orientação, safe-area, teclado físico ou luvas.
- A aplicação oferece skip link, foco visível e controles rotulados, mas não foi executada auditoria axe/WCAG completa nem ensaio com leitor de tela.
- O build mede apenas o bundle compilado. Lighthouse, rede lenta, consumo de memória e desempenho em aparelhos modestos não foram medidos.
- Offline cobre shell e cópia seletiva de texto em IndexedDB sob ativação do operador. Catálogo, busca e mídia dependem da API; não há sincronização, revogação remota nem política multiusuário.
- Os testes de segurança cobrem o token compartilhado opcional e alcance de arquivo local. Não há SSO/RBAC, então não existe prova de isolamento por usuário/recurso. Não foi feito pentest.
- A reprodução usa MP4 criado pelo próprio teste; não prova compatibilidade ou autorização do acervo externo.
- Sem validação de campo, hardware POD, identidade corporativa, AWS Quick, Vercel ou conteúdo de produção.

## Falha encontrada e correção

Na primeira execução, `wait_for_function` causou bloqueio por CSP ao avaliar JavaScript como string. O teste foi alterado para observar progresso de reprodução dentro do elemento `<video>`, mantendo a CSP. As 10 unidades passaram na execução seguinte.

## Navegador sem instalação e Vercel

- Build da API local, suíte de 10 testes e regressão de navegador passaram.
- HTML com snapshot privado servido no Cloud a 390 px. Com requisições à API bloqueadas, a busca de VSOP-024 abriu D002, o original respondeu e uma miniatura local carregou.
- O Chromium gerenciado bloqueia navegação `file://`. O ensaio acima exercitou o mesmo pacote por HTTP. Duplo clique no Windows corporativo e instalação no Android seguem sem ensaio em dispositivo.
- Build PWA sintético a 390 px. Busca por VSOP-900, abertura do documento fictício e recarga offline passaram com o service worker ativo.
- Projeto Vercel `vcp3-pod-rme-demo` vinculado ao GitHub. Deploy `dpl_DQsPc7shjHyCn5r6fD8DSxt4scjo` confirmado READY e snapshot sintético verificado por HTTP autenticado.

## Incremento 28/12/2026 — abertura tecnológica
- `npm ci`, `npm run build` e `npm run build:demo`: PASS. Ambos os builds contêm o PNG original (SHA-256 2f2519f9e4b1db3f0490fbf5591e651ce535cb4b1e3702db67ac98d549d0e6b1) e listam o caminho do logo no service worker.
- `python3 -m unittest discover -s tests`: 6 testes descobertos; 5 PASS e 1 skip devido a FFmpeg ausente. O número não substitui os 10 testes históricos com base local.
- `python3 scripts/audit_matrix.py`: PASS, 106 técnicos + 70 UX; não reclassifica os critérios sem prova.
- Acervo privado: 126/126 hashes DOCX, 1542/1542 trechos, 1706/1706 hashes de ocorrência e 1146/1146 hashes únicos visual reconciliados. PDF 112 páginas; sem homologação de variante.
- Ensaio visual automatizado: tests/startup_browser.py passou com Chromium alternativo temporário (o Chromium do sistema estava incompleto), nos seis viewports 320/375/390/768/1024/1440, decodificação da logo, dispensa, movimento reduzido, erro e timeout da API. Screenshot de 390 px revisado visualmente.
- Empacotador portátil inclui o PNG. ZIP multimídia 02 recuperado e validado (32/32 hashes de foto, 67 fontes, 31 trilhas, 143 registros RAG). Sem teste em Windows/Android físico nem leitor de tela.


## Evidências de teste — jornada guiada
Ver GUIA_RME.md para comandos, resultados, cobertura e limitações desta onda. Base: main 0ff07bccaf8c01eca2fedc359030ea831d0b0774.
Não houve intervenção industrial ou validação local de procedimentos/equipamentos. Dados usados em registros do teste foram sintéticos; não publicados. Testes históricos de outros módulos constam nas respectivas documentações.
