# VCP3 POD · diário compartilhado de rondas

**Piloto privado para TI e RME, 29/12/2026.** Uma instalação atende uma planta. As equipes BLUE e RED podem consultar o mesmo histórico por equipamento, inclusive as imagens de condição e correção. Cada envio conserva ID, responsável autenticado, turno, hora de origem e recebimento, ativo, fonte e revisão pendente. A aplicação não aprova intervenções ou libera máquinas.

## Decisão de arquitetura

| Ambiente | Como funciona |
|---|---|
| Site estático ou arquivo HTML | O diário continua no navegador, sem consulta à API privada e sem envio de registros anteriores. |
| Servidor interno, com URL própria | O processo Python entrega o site compilado e a API na mesma origem. Em Ronda é exigida uma chave individual. A escolha de cor identifica a equipe. |
| Volume privado persistente | Um arquivo SQLite no disco local do servidor contém contas, registros, imagens e eventos de auditoria. Não compartilhar o arquivo entre estações ou colocá-lo em OneDrive, Drive, pasta de rede ou Git. |
| Sem conexão | Após login, a aba aceita registros na fila IndexedDB cifrada por conta com AES-GCM. O navegador envia na reconexão, ao entrar de novo com a mesma conta, a cada minuto ou em Sincronizar enquanto a ronda estiver aberta. |

A autenticação é individual e temporária, com papéis de leitura e escrita. Não há SSO, assinatura eletrônica, alarme automático, distribuição por ativo, trilha imutável ou integração com o CMMS oficial. O piloto não foi instalado na rede industrial. O plano de produção e os dados aceitos devem ser definidos pela organização.

## Instalação em uma VM ou estação dedicada

A partir da raiz do repositório num checkout limpo, usar Python 3.12, conta de serviço sem privilégios e disco cifrado persistente. O diretório de dados fica fora da raiz do projeto. O exemplo Linux usa o diretório pessoal privado da conta de serviço. Cada organização deve definir o destino e a retenção.

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r operations/requirements.txt
python scripts/site.py
export VCP3_DB="$HOME/.local/share/vcp3/diario.sqlite3"
python -m operations --db "$VCP3_DB" issue tecnico01 tecnico --hours 12
python -m operations --db "$VCP3_DB" issue leitor01 consulta --hours 12
python -m operations --db "$VCP3_DB" serve
```

Para Windows, no PowerShell da conta de serviço, usar o mesmo checkout. O administrador deve restringir a ACL da pasta de dados ao serviço e aos operadores de backup autorizados.

```powershell
py -3.12 -m venv .venv
$python = ".\.venv\Scripts\python.exe"
& $python -m pip install -r operations/requirements.txt
& $python scripts/site.py
$db = Join-Path $env:LOCALAPPDATA "VCP3\diario.sqlite3"
& $python -m operations --db $db issue tecnico01 tecnico --hours 12
& $python -m operations --db $db issue leitor01 consulta --hours 12
& $python -m operations --db $db serve
```

Os logins são exemplos. Reservar um identificador permanente por pessoa. A emissão apresenta a chave uma vez no terminal. Não registrar a saída em logs do serviço, tickets, e-mails, chat, arquivos públicos ou scripts. Distribuir pelo cofre de segredos aprovado. Reemitir para o mesmo login revoga a chave anterior e conserva o vínculo com a fila. Nunca reciclar o login entre pessoas. A validade aceita de 1 a 720 horas, com 12 horas por padrão. Use a menor duração prática.

O comando serve escuta apenas em **127.0.0.1:8877**. Para teste no próprio computador abra http://127.0.0.1:8877/#/rounds. Se o diretório site for servido por um servidor estático comum, ele continuará em modo local. A edição privada requer o processo operations. O comando scripts/site.py usa o shell pré-compilado. Para recompilar a partir do código use npm ci e npm run build:site.

## Para chegar aos celulares

1. Provisionar um endereço HTTPS interno dedicado, com certificado confiável nos aparelhos da equipe e acesso restrito por rede autorizada ou VPN. Usar um processo supervisionado com reinício e o mesmo volume persistente.
2. Encaminhar a raiz inteira do host, inclusive /rme/v1/, para o processo de loopback. Manter o cabeçalho Authorization da aplicação. Restringir o acesso à origem por gateway corporativo e aplicar limites de requisições e concorrência. Não expor a porta diretamente à rede pública.
3. Desativar logs de corpos, credenciais e parâmetros sensíveis. Respeitar Cache-Control private, no-store da API. Dimensionar o proxy para até 49.000.000 bytes por envio. Avaliar arquivos temporários do proxy, criptografia de disco e limites de armazenamento.
4. Testar dois aparelhos gerenciados e duas contas diferentes em ambiente de homologação. Fechar o piloto para dados internos até aprovação de Segurança da Informação, TI e RME. Os anexos podem conter metadados sensíveis, pois os bytes originais são preservados.
5. Com o endereço aprovado, abrir a URL interna, selecionar equipe, acessar Ronda e autenticar. A PWA instalada pela URL pública pertence a outra origem. Não há importação automática de dados antigos. Exportar apenas quando permitido pelo site e revisar antes de migrar.

## Caminho do registro

- **Técnico** salva ronda ou erro com descrição, código e fotos. O autor é ligado à credencial pelo servidor. **Consulta** vê os registros, sem formulário de escrita. Todos os autorizados da instalação enxergam os dois turnos.
- O dispositivo grava a fila antes de enviar. O servidor confere autorização, formato, limites e integridade, grava os metadados e imagens na mesma transação e confirma o UUID. Cada foto aceita JPEG, PNG ou WebP estático até 6 MB e 32 megapixels, até três por campo. Fotos são baixadas por demanda.
- Mesmo ID, autor e conteúdo devolvem a confirmação original. ID com conteúdo diferente gera conflito 409. Dados inválidos ou maiores que o permitido seguem pendentes. Preservar o aparelho, registrar o incidente e envolver TI. Ainda falta interface para corrigir ou reconciliar esses itens. Não limpar o navegador durante a análise.
- A fila de um usuário fica cifrada no aparelho. Apenas uma sessão da mesma conta obtém do servidor a chave da fila. O servidor guarda esse material, portanto seu banco e backups devem ser protegidos. Não existe promessa de criptografia ponta a ponta.
- Após confirmação, a cópia da fila é retirada do dispositivo. O histórico compartilhado exige rede. Não há login offline novo. Os dados visíveis em memória durante uma queda de rede permanecem na sessão até encerramento. A revogação impede novos acessos no servidor e é percebida pelo cliente na próxima consulta. Saída por inatividade de 15 minutos ou sessão máxima de 8 horas, limitada pela credencial. Finalizar o formulário antes de trocar de turno ou navegar para outra aba da aplicação.
- Os totais de relatos usam equipamento, tag e código. Eles não comprovam reincidência de causa raiz. Em emergência, usar o canal oficial imediatamente.

## Administração e recuperação

```bash
python -m operations --db "$VCP3_DB" revoke tecnico01
python -m operations --db "$VCP3_DB" backup "$HOME/.local/share/vcp3/copia-01.sqlite3"
```

O backup exige destino novo e verifica a integridade do SQLite. Agendar em armazenamento protegido conforme RPO e RTO acordados. Replicar a cópia pronta em cofre isolado, testar restauração e monitorar espaço e falhas. Para restaurar, parar o serviço, preservar a base atual, testar a cópia isolada e usar outro caminho para o arquivo recuperado. Antes de reabrir o acesso, revisar todas as revogações posteriores ao backup e emitir novas chaves conforme necessário. Uma cópia antiga pode reativar credenciais antes revogadas.

**Reversão.** Suspender novos envios, esvaziar as filas dos aparelhos, preservar backup e retirar o acesso ao host privado. A edição local não consegue abrir a fila corporativa. Não remover os dados dos navegadores enquanto houver pendências.

## Evidência reproduzível

- python -m unittest discover -s tests -p test_operations.py verifica autorização, expiração, revogação, anexos inválidos, idempotência simultânea, conflitos, paginação, contagem e restauração.
- Gerar site, instalar Playwright e apontar CHROMIUM_PATH para Chromium. Executar python tests/team_browser.py para testar duas sessões independentes em loopback. O teste só usa credenciais temporárias e imagens de teste. Verifica envio offline, recebimento por outro perfil, ausência de registros da API no Cache Storage e bloqueio da conta revogada.
- Validar separadamente em aparelhos físicos, com fotos pesadas, falha de disco, recuperação após reinício físico do dispositivo e reconexão real. Medir volume e concorrência antes de ampliar. Mais de um servidor ou maior carga exigem migrar para banco transacional e armazenamento de objetos gerenciados pela TI.
