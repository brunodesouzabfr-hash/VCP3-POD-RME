# VCP3 POD-RME · auditoria e benchmarking de produto
28 de dezembro de 2026 · Entrega documental · Sem mudança no aplicativo

**Decisão recomendada** · tornar busca e atalhos utilizáveis em 360 px antes de acrescentar navegação. O exemplo de consulta já chega ao trecho em dois cliques. O problema observado é a posição dos controles. Preservar o aviso de demonstração, retirar a repetição de títulos e deslocar a mensagem de desenvolvimento para o menu. Em seguida testar uma foto autorizada com lista de componentes e vínculo à revisão, antes de investir em 3D.

- [Catálogo de 48 referências, galeria externa, matriz e ranking](CATALOGO.md)
- [Mapa dos 13 módulos, jornadas, cinco wireframes, componentes e viabilidade](DESIGN.md)
- [Checklist de QA, prioridades e critérios de aceite](QA.md)
- [Matriz incremental com referências aos requisitos originais](MATRIZ.json) · [Auditoria histórica](../AUDIT_MATRIX.json)

## O que foi observado

Na [demo publicada](https://vcp3-pod-rme-demo.vercel.app/) selecionar o exemplo VSOP-900 e abrir o resultado leva ao [trecho DEMO-C01](https://vcp3-pod-rme-demo.vercel.app/#/document/DEMO-D01/DEMO-C01). A data está pendente e a amostra não demonstra mídia operacional. Dois cliques neste caminho conhecido não garantem a mesma facilidade para procurar um alarme desconhecido.

Comparação de [main](https://github.com/brunodesouzabfr-hash/VCP3-POD-RME/tree/eb8eb1a7500de679f31ae00b834a9868d5a56ad9) e [feature/rme-tech-intro](https://github.com/brunodesouzabfr-hash/VCP3-POD-RME/tree/314c56fc80a1000def6df4525dbe9dfc35b82d6e), cinco commits adicionais. A feature contém TechIntro, saída por prontidão ou erro, limite de 5 s e backlog filtrável. A marca depende da configuração. A presença do PNG solicitado como padrão não foi confirmada. O filtro VIS-08 devolveu um item. Não há comprovação de que a feature esteja em produção.

**Método** · builds locais npm run build:demo em cópias dos frontends, Chromium via Playwright, service workers bloqueados, zoom padrão. Medição ao aparecer .quick a, limites inferiores arredondados por getBoundingClientRect, início da barra .mobileDock e altura do botão .find. Considerar inteiro o atalho cujo limite inferior não ultrapassa a barra. Capturas locais abaixo. Não há correspondência de SHA comprovada com a Vercel.

Versão | Janela CSS | Limites dos atalhos (px) | Barra (px) | Inteiros
---|---|---|---:|---:
main | 360×640 | 718, 778, 838 | 584 | 0/3
feature | 360×640 | 786, 846, 906 | 584 | 0/3
main | 390×844 | 697, 757, 817 | 788 | 2/3
feature | 390×844 | 765, 825, 885 | 788 | 1/3
main | 1440×960 | 709, 709, 709 | ausente | 3/3
feature | 1440×960 | 777, 777, 777 | ausente | 3/3

Em ambas, corpo 16 px, menor tamanho computado em elemento com texto e altura 9 px, busca móvel 44 px. O deslocamento de 68 px coincide com o aviso adicional. JS gzip de 77,43 para 91,95 kB (+14,52 kB). Diferença entre versões inteiras, sem atribuir o custo à animação isoladamente. Não mede latência de rede. Evitar painel inicial com 13 cartões, scanner inerte, indicador verde sem telemetria e barra de progresso fictícia.

## Governança e fontes

176 itens históricos · 2 PASS, 92 PARCIAL, 60 FAIL, 19 BLOQUEADO e 3 N/A. A feature preserva a sequência e soma VIS-08 a VIS-11, OPS-18 e GOV-13. São 182 IDs, 177 em aberto no painel histórico. Os oito aceites móveis detalham esses requisitos e não aumentam a contagem. Quatro FAIL e quatro PARCIAL no recorte móvel da main. As 176 classificações antigas não foram reensaiadas integralmente. Nenhuma issue ou PR apareceu na consulta inicial. Fontes de histórico disponíveis incluem mensagens fornecidas, checklists, commits e handoffs, sem acesso integral a outro chat do Codex.

Revisão local de integridade e inventário, sem importar dados de campo para este relatório. Confrontados os planos mestre e coleta, base principal, índice, TXT, ZIP de originais, expansões de conhecimento, operacional e multimídia, acervo visual, PDF, logo, checklists e protocolo. Quatro pares duplicados por hash. Conferidos 126 documentos, 1.542 trechos, 1.706 ocorrências visuais e 1.146 originais únicos. Na expansão multimídia, 32 fotos referenciadas, 67 fontes, 31 trilhas e 143 registros complementares. Isso não valida direitos, vigência, conteúdo de cada imagem ou equivalência de todas as cópias do Drive.

- [ ] P0 · conciliar expansões sem somar falhas repetidas. Conservar revisão e origem, confirmar autorização de uso, perfis, retenção, cópia de segurança e restauração.
- [ ] P1 · abrir ficha de curadoria separada para Müller Martini Vareo PRO, InfiniTrim, Challenge TITAN 265TC, KOMFI AMIGA 52, Canon imagePRESS V1350 e SMIPACK HSL500. Para a TITAN, revisar a variante do PDF antes de relacionar qualquer figura. Repetir para transporte, acionamentos, sensores, pneumática, CLPs e painéis.
- [ ] Para cada figura, confirmar modelo, série, fonte, revisão, página ou tempo de vídeo, direitos, posição e função. Associar falha, peça e solução somente com evidência. Distinguir fotografia, ilustração conceitual e imagem de referência. Registrar ausência e busca sem resultado.
- [ ] P2 · comparar identificação por lista, foto e CAD. Medir tempo, retorno à fonte e escolha errada. Suspender piloto se houver confusão de variantes.

## Galeria de evidências locais

Todas as imagens usam a demonstração sintética da main, exceto o backlog da feature. São telas do navegador, sem teste físico de Android, câmera, sincronização ou validação operacional.

### Backlog da feature

![Backlog da feature](evidencia/backlog.jpg)

### Diagnóstico

![Diagnóstico](evidencia/diagnosis.jpg)

### Trecho documental

![Trecho documental](evidencia/document.jpg)

### Ficha demonstrativa

![Ficha demonstrativa](evidencia/equipment.jpg)

### Salvos

![Salvos](evidencia/favorites.jpg)

### Desktop

![Desktop](evidencia/home-1440.jpg)

### Início compacto de 360 px

![Início compacto de 360 px](evidencia/home-360.jpg)

### Início de 390 px

![Início de 390 px](evidencia/home-390.jpg)

### Cópias locais

![Cópias locais](evidencia/offline.jpg)

### Pesquisa

![Pesquisa](evidencia/search.jpg)

### Termo sem correspondência

![Termo sem correspondência](evidencia/search0.jpg)
