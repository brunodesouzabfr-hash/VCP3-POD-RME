# Distribuição sem instalação

## Vercel e Android

O projeto Vercel usa a raiz do repositório, executa `npm run build:demo` e publica `dist-demo/`. O build usa Node no ambiente de compilação e inclui somente a fixture gerada em `scripts/demo.mjs`. O navegador consulta os dados sintéticos localmente. O manifest e o service worker permitem usar o demo como PWA e recarregar o conteúdo após a primeira visita online. No Android, abra a URL no Chrome e use **Instalar app** ou **Adicionar à tela inicial**, quando disponível. Não há APK assinado nesta entrega.

## Acervo privado sem instalação no Windows

Em uma estação de preparação, compile com `npm run build` e gere o ZIP com `python3 -m scripts.portable`. Na estação de consulta, extraia a pasta `VCP3-NAVEGADOR` ao lado de `private`, dentro do pacote VCP3 já extraído, e abra `VCP3-NAVEGADOR/ABRIR-VCP3.html` no navegador. A consulta usa arquivos locais. A política corporativa precisa permitir HTML e JavaScript locais. A atualização contém um snapshot privado e deve ser entregue somente por meio autorizado.

O fluxo da API local continua disponível para desenvolvimento e ingestão. O modo HTML empacota uma cópia de leitura, sem sincronização ou revogação remota. Atualizações da base exigem gerar um novo snapshot. Para hospedar o acervo real, continuam pendentes identidade, autorização por recurso, armazenamento privado, auditoria, retenção e aprovação corporativa.
