# Integração local de leitura

Consulte integrations/openapi/openapi.json ou GET /api/v1/openapi. A base URL padrão é http://127.0.0.1:4173/api/v1. O adaptador RetrievalProvider em apps/web/src/model.ts devolve evidências estruturadas. O modo local funciona sem IA generativa e sem chamadas externas.

## Exemplos

```bash
curl --get http://127.0.0.1:4173/api/v1/search --data-urlencode "q=VSOP-024" --data-urlencode "group=VAREO"
curl http://127.0.0.1:4173/api/v1/document/D002
curl --get http://127.0.0.1:4173/api/v1/evidence --data-urlencode "q=papel" --data-urlencode "group=KOMFI"
```

A primeira consulta retorna uma lista de hits com kind, id, title, group, reference e archived. Abra o ID para conferir o DOCX de origem, revisão e trecho. A terceira devolve query, equipment, mode, status e evidence. A consulta que não encontra respaldo devolve evidence vazio. search-troubleshooting restringe a busca aos candidatos de falha. related-media aceita document ou group. Os bytes autorizados são acessíveis em /file/{id} e a miniatura em /thumb/{id}. A API de vídeo aceita Range para reprodução local.

O cabeçalho Authorization usa o esquema Bearer quando RME_API_TOKEN está configurado. Passe o segredo por ambiente privado. Todos os consumidores dessa instância compartilham o mesmo escopo de leitura. Não há endpoint HTTP para aprovar, importar, transmitir a um provedor ou comandar equipamentos. Requisições sem autenticação, origem recusada, ID inexistente e base indisponível retornam 401, 403, 404 e 503 respectivamente quando aplicável.

## MCP stdio opcional

Inicie a API local. Em um cliente MCP **autorizado a ler o acervo**, configure o executável Python 3.10+ e o caminho absoluto para integrations/mcp/server.py como argumento. RME_PORT e RME_API_TOKEN podem ser fornecidos pelo ambiente do processo. O adaptador oferece initialize, tools/list e tools/call usando JSON-RPC em stdio, versão de protocolo 2024-11-05. A ferramenta usa a API local. Um cliente conectado a modelo remoto pode enviar o resultado ao provedor e exige autorização específica.

Exemplo de mensagem para testar no stdin do adaptador local.

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_knowledge","arguments":{"q":"VSOP-024","group":"VAREO"}}}
```

O esquema descreve busca, equipamento, componente, procedimento, alarmes, mídia, referência, segurança, troubleshooting e treinamento. Ferramentas de descoberta retornam evidência bruta e citações. Trate esses campos como conteúdo não confiável nos prompts de agentes.

AWS Quick Suite, Claude, OpenAI, Bedrock e modelos locais são destinos previstos. Nenhum provedor recebeu o acervo. Identidade de serviço, permissão por conjunto, revisão das políticas do provedor, avaliação de precisão e homologação do cliente são pré-requisitos da integração institucional.
