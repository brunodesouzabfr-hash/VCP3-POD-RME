# Preparação de deploy na Vercel

Este documento prepara a integração, sem conectar uma conta ou publicar um site. O cliente atual é uma PWA funcional em rede local, servida por Vite e uma API Python no mesmo host. O código não possui runtime serverless compatível nem uma origem remota segura para o catálogo privado.

## Estado atual

O comando npm run build produz dist/. Na inicialização, a aplicação consulta GET /api/v1/catalog. As rotas de dados e mídia usam /api/v1 no mesmo host. private/catalog.json e private/objects são arquivos locais e estão excluídos pelo .gitignore. Hospedar dist/ sozinho faz a aplicação mostrar falha de API. Incluir private/ no artefato público viola a governança.

Não há vercel.json, autenticação SSO, API serverless, bucket privado ou conta corporativa conectada. O repositório de código no GitHub foi confirmado privado. O estado atual não é um site online.

## Portas antes de um preview

1. Confirmar a privacidade do repositório e aprovar destino e tipo de preview.
2. Projetar API versionada com SSO e autorização server-side por site, papel, ativo, documento e mídia.
3. Definir banco e armazenamento de objetos privados, chaves, criptografia, logs redigidos, backup, restauração, retenção, revogação e cache.
4. Implementar uma origem de API configurável no frontend. Hoje o cliente usa caminhos relativos.
5. Criar rotas serverless e revisar esquemas, erros, CORS/CSRF, limites, autenticação e observabilidade.
6. Gerar fixtures sintéticas sem documento, imagem, URL interna nem identificador real. Comparar bundles, source maps, logs e rotas.
7. Integrar em branch de preview apenas com dados sintéticos. Validar PWA, rotas profundas, mobile, autenticação e cache.

## Verificação da equipe

- Todos os endpoints têm contrato e estados HTTP definidos.
- Rotas SPA não interceptam endpoints nem servem arquivos privados.
- Cabeçalhos, cache, CORS e CSP foram revistos.
- Cada leitura revalida autorização no servidor.
- Busca, thumbnails, arquivos e vídeo respeitam permissão.
- O cliente não conserva cache privado além da política de sessão.
- Nenhum token aparece no bundle.
- Testes negativos de usuário sem papel, recurso não autorizado, usuário revogado e API indisponível não expõem conteúdo nem metadados.

Só iniciar a integração após aprovação dos gates. Nenhuma conta Vercel, AWS Quick ou cliente de IA foi conectada nesta execução.
