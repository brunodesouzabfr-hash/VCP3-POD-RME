# Segurança

A versão local atende uma estação de usuário autorizado e vincula o servidor a 127.0.0.1. A API rejeita hosts fora de localhost e requisições de navegadores com origem cruzada identificada. O servidor entrega arquivos por ID do catálogo e serve apenas o build fechado como conteúdo estático. O cliente escapa texto com React, o navegador recebe CSP de mesma origem, bloqueio de frames, nosniff e no-store. Os links externos se abrem por ação do usuário, sem referrer.

Para restringir a leitura por outros processos locais, defina RME_API_TOKEN no ambiente do servidor. O cliente HTTP usa Bearer, e o navegador pode autenticar com usuário rme e o mesmo segredo no desafio Basic sobre loopback. Quem controla a conta do sistema e a pasta privada continua tendo acesso. Use dispositivo autorizado, permissões de diretório e proteção de disco corporativa. O perfil local ainda não implementa identidade corporativa, RBAC por ativo ou administração remota.

A ingestão incremental limita expansão, profundidade ZIP e tamanho, rejeita caminhos de travessia e arquivos criptografados, verifica tipo de imagem e contêiner MP4, e mantém novos itens em revisão. Scripts, SQL, macros e HTML anexados são dados passivos. O fluxo curado de reconstrução foi projetado para o conjunto VCP3 identificado e deve ser executado com cópia de segurança. Faça triagem de confiança e varredura corporativa antes de processar materiais desconhecidos.

O assistente retorna fontes e hipóteses com escopo de família. Nenhum caminho da aplicação escreve em PLC, HMI ou equipamento. Use LOTO, EPI, PTW e HRO aplicáveis e confirme versão e modelo com responsável autorizado. Registre problemas de segurança em canal interno, omitindo material sensível em rastreadores públicos.
