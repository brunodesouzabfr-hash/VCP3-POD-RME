# VCP3 POD — RME Knowledge Engine

Biblioteca privada de conhecimento técnico para a operação Print on Demand (POD), que produz livros sob demanda. A primeira versão dá acesso às famílias de equipamentos, documentos de manutenção, evidências visuais e trilhas de estudo. Funciona em português e sem conta de IA. A finalidade é apoiar consulta e treinamento de RME.

## Abrir sem instalar Python

No Windows, extraia a atualização privada `VCP3-NAVEGADOR-atualizacao-privada.zip` dentro da pasta `VCP3-POD-RME` já extraída, onde fica a pasta `private`. Abra `VCP3-NAVEGADOR/ABRIR-VCP3.html` no Edge ou Chrome. A consulta, a busca e a mídia local usam o navegador e os arquivos do pacote. Veja [os modos de distribuição](docs/DEPLOYMENT_VERCEL.md).

A demonstração para Vercel é compilada com `npm run build:demo` a partir de dados fictícios. Ela pode ser aberta no navegador ou instalada como PWA em navegadores compatíveis, inclusive no Android.

## Abrir o pacote pelo servidor Python

1. Extraia o ZIP completo em uma pasta privada autorizada. A pasta `private` deve ficar ao lado de `api` e `dist`.
2. Com Python 3.10 ou superior instalado, abra **INICIAR-WINDOWS.cmd**. O navegador acessa a biblioteca em **http://127.0.0.1:4173**. O terminal permanece aberto durante a consulta.
3. Na página inicial, procure **VSOP-024**. Abra o resultado e confira identificação, revisão, data e imagens associadas. Use **Baixar original** para abrir o DOCX no aplicativo autorizado.
4. Encerre o servidor com Ctrl+C no terminal. Uma segunda instância pode usar outra porta com `py -3 -m api.server --port 4174 --open`.

O pacote pronto contém a interface compilada e a base privada montada. Node.js e serviços externos são dispensáveis para a consulta. O navegador local precisa usar a mesma máquina que executa o servidor.

### Linux ou macOS

Na pasta do projeto, execute `python3 -m api.server`. Acesse http://127.0.0.1:4173. O comando `--open` é opcional.

## Usar o acervo

- **Pesquisa universal** recupera documentos, equipamentos, mídia, componentes, hipóteses e trilhas. Use o código VSOP, termos em português ou inglês, equipamento ou sintoma. Resultados documentais abrem a seção citada. Versões arquivadas exigem a seleção do filtro.
- **Equipamentos e mapa** relacionam funções documentadas, fotos reais, códigos e famílias. O mapa organiza funções produtivas e auxiliares. A topologia física permanece em revisão.
- **Procedimentos** exibe texto com referências locais, vigência, versões e caminho de origem. A consulta do DOCX original preserva layout e tabelas.
- **Multimídia** oferece filtros, ampliação, comparação, tela cheia, notas pontuais de sessão e referências de origem. Vídeos MP4 importados e liberados abrem em player com marcação temporal. O lote inicial contém fotografias e referências externas a vídeos.
- **Diagnóstico guiado** registra o relato e pesquisa referências por família e sintoma. O anexo de evidência no formulário identifica o nome do arquivo apenas em memória. Hipóteses de catálogo têm rótulo próprio. Confirme variante, risco e vigência junto ao responsável local.
- **Treinamento** abre 31 trilhas, fontes, perguntas de revisão e critérios de escalonamento. A conclusão de estudo e a autorização de trabalho seguem processos distintos.
- **Salvos e histórico** conserva IDs no armazenamento de sessão. O tema é uma preferência local. Cópias textuais offline podem ser habilitadas pelo responsável do dispositivo.
- **PWA** pode ser instalada pelo menu de instalação do navegador compatível. O conteúdo privado fica fora do cache automático da interface. Para habilitar o botão de cópia em um dispositivo autorizado, defina `RME_ALLOW_OFFLINE=1` antes de iniciar. A exclusão fica em Salvos e histórico → Consultar cópias offline.

## Usar os documentos do computador

A ingestão lê arquivos de uma pasta local em modo de leitura. No Windows, execute os comandos abaixo em PowerShell, na pasta extraída, **somente para reconstruir a base a partir de um lote que contenha os índices, o TXT, os DOCX e as expansões usadas na auditoria**. A versão pronta já funciona com os documentos conferidos. Uma reconstrução deve ocorrer com o servidor parado e uma cópia privada da base anterior.

```powershell
py -3 -m pip install -r requirements-ingestion.txt
py -3 -m ingestion.build "$env:USERPROFILE\Downloads\vcp3 documents"
```

A auditoria isolada usa `py -3 -m ingestion.audit "$env:USERPROFILE\Downloads\vcp3 documents"`. Consulte docs/AUDITORIA.md para os arquivos canônicos e as limitações. Para materiais adicionais, use a importação incremental. Cada liberação requer revisão local de conteúdo, direitos e associação com o equipamento.

```powershell
py -3 -m ingestion.add stage "$env:USERPROFILE\Downloads\vcp3 documents\maquinário vcp3.zip"
py -3 -m ingestion.add list
```

Depois da conferência, substitua o ID e o título abaixo pelos dados efetivamente revisados. O parâmetro opcional `--document D002` vincula uma mídia a um documento da mesma família.

```text
python -m ingestion.add approve ID_DA_MIDIA --group VAREO --title "Descrição conferida pelo revisor"
```

A fila aceita ZIP, DOCX, PDF, Markdown, TXT, CSV, JSON, JSONL, JPG/JPEG, PNG, WebP e MP4. PDF utiliza pypdf. Vídeos exigem ffmpeg e ffprobe locais. Formatos sem extrator em ZIP permanecem nos bytes originais do contêiner. PDF digitalizado sem camada de texto permanece dependente de OCR. Atualize a página após a liberação.

## Desenvolvimento e verificação

Requer Node.js 22.12+ e Python 3.10+. Na raiz, instale as dependências e compile.

```bash
npm ci
npm run build
python3 -m pip install -r requirements-ingestion.txt
python3 -m unittest discover -s tests
python3 -m api.server
```

Para o ensaio real de interface instale o pacote Python Playwright e Chromium. Execute `python3 tests/browser.py`. O ensaio usa porta efêmera e perfil de navegador descartável. Testes documentais reais dependem da base privada. A CI usa dados de teste e compila somente código.

## Documentos do projeto

| Necessidade | Arquivo |
|---|---|
| Inventário, equivalências e lacunas | docs/AUDITORIA.md, DOCUMENT_REGISTRY.json, MEDIA_MANIFEST.json |
| Entrega verificada, limites e evolução | PROJECT_STATUS.md, ROADMAP.md, CHANGELOG.md |
| Arquitetura, campos e contratos | ARCHITECTURE.md, KNOWLEDGE_SCHEMA.md, INTEGRATION_GUIDE.md |
| Uso autorizado e retenção | SECURITY.md, DATA_GOVERNANCE.md |
| Contexto para desenvolvedores e IA | AGENTS.md, CLAUDE.md, AI_CONTEXT.md, PROJECT_KNOWLEDGE_BASE.md, llms.txt, CONTRIBUTING.md |
| Auditoria dos dois checklists (176 critérios) | docs/AUDIT_REPORT.md, docs/AUDIT_MATRIX.csv, docs/AUDIT_MATRIX.json, docs/checklists/ |
| Evidências, lacunas, decisões e handoff | docs/TEST_REPORT.md, docs/DATA_GAPS.json, docs/DECISIONS.md, docs/NEXT_HANDOFF.md |
| Preparação futura para Vercel | docs/DEPLOYMENT_VERCEL.md |

O pacote com dados destina-se a armazenamento privado autorizado. O repositório local separa código, contratos e documentação do material operacional. Deploy, publicação e conexão a provedores dependem de autorização específica.
