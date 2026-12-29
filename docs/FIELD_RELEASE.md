# Horizonte Amazônico · 28/12/2026

O acervo aprovado para esta versão está no repositório público. O diretório private continua excluído. As origens auxiliares, exclusões e divisão dos lotes estão no [inventário](../acervo/README.md). A compilação verifica hashes e restaura 2.444 objetos, 126 documentos e 1.157 referências de mídia. A seleção mostra oito fotos. A galeria de campo oferece 19 quadros e dois trechos com identificação temporal. Confirmar modelo e aplicabilidade no local.

## Testes locais

- Build TypeScript/Vite e conferência de integridade concluídos. Dez testes unitários passaram. Contratos regenerados sem diferença.
- Chromium, por arquivo e HTTP, com 360, 390 e 1440 px. Abertura da ficha, troca de ponto e item correspondente, metadados de dois vídeos, filtro VIS-08 e VSOP-024. Medição complementar de 320 e 768 px sem rolagem horizontal do documento.
- Teste da API local com busca, original, favoritos, galeria, zoom, diagnóstico, alarme, treinamento, mapa, tema e cópia textual offline.
- Nova paleta com azul claro #38BDF8, amarelo #FACC15, azul marinho #1E3A5F, grafite #232F3E e fundo #F3F4F6. Cores aplicadas por função e contraste. Não há quota rígida de pixels por tela.
- Pendências de campo incluem câmera em aparelho físico, instalação e atualização de PWA em Android e iOS, validação de variantes e revisão técnica das anotações.

O site é de leitura, sem SSO ou escrita operacional. Publicação autorizada para este conjunto. Não generalizar permissão para novas mídias.

## 29/12/2026 · TEC-02 e UX-64
No ensaio móvel em produção, o índice foi recarregado sem rede, mas imagens sob demanda faltaram. Agora a instalação do service worker inclui as nove miniaturas de referência do catálogo e armazena outras miniaturas consultadas conforme disponibilidade do navegador. Versão de cache recalculada após gerar o roteiro de instalação. Nenhum arquivo original integra a lista de miniaturas. O teste de regressão em tests/site_browser.py verificou as oito capas da tela inicial após recarga sem rede e a consulta textual VSOP-024 em Chromium. Permanecem pendentes a instalação em aparelhos físicos, gestão de espaço e revogação da cópia.
