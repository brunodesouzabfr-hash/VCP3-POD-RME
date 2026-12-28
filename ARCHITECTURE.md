# Arquitetura

A aplicação tem três limites. A ingestão local confere hashes e extrai dados passivos. A API Python consulta uma fotografia normalizada da base, serve trechos e resolve arquivos por identificador. O cliente React e TypeScript consome apenas essa API. O Vite compila a interface. CSS nativo organiza contraste, foco, temas e layouts responsivos com poucas dependências. O servidor usa a biblioteca padrão do Python e as miniaturas usam Pillow.

O índice em memória atende ao volume inicial. O conjunto pode ser regenerado e trocado atomicamente sem recompilar o cliente. A busca lexical pondera título, família, identificador, sinônimos e conteúdo. Um adaptador fornece evidências com citações e permite substituir o recuperador sem alterar a navegação. Embeddings, reordenação neural e inferência externa integram o roadmap.

O diretório private contém arquivos de origem endereçados por hash, miniaturas e índices restritos. A raiz expõe registros gerados para administração local. Nenhum desses arquivos entra no Git. O build web contém apenas a interface. A API inicia na interface de loopback para uso privado em uma estação autorizada. Clientes de integração usam um token de leitura configurado localmente. A implantação compartilhada exige autenticação corporativa e revisão dos controles.

A PWA conserva a interface e, mediante ação explícita em dispositivo autorizado, uma cópia textual de um documento no IndexedDB. O usuário pode excluir as cópias. O cache de interface tem uma lista de extensões de build permitidas. Arquivos do acervo e mídia trafegam pela API com no-store.

O modelo distingue família de equipamento, grupo documental e ativo físico. Relações funcionais do mapa vêm do inventário preliminar. A topologia física e números de ativos precisam de validação local. Recursos de leitura, mídia e busca ficam em módulos separados. As subpastas futuras de plataformas e integrações são criadas quando houver implementação.
