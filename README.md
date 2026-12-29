# VCP3 POD-RME Assistant

[Aplicação web e celular](https://vcp3-pod-rme-demo.vercel.app/) · [Galeria](acervo/galeria/) · [Acervo](acervo/) · [Instalação e atualização](docs/DEPLOYMENT_VERCEL.md)

Consulta técnica para Print on Demand em Cajamar, SP. O endereço conserva o nome histórico do projeto Vercel. A compilação da main usa o acervo real aprovado. Selecione uma máquina ou procure equipamento, erro ou VSOP. Deslize as abas para ver mais funções. Em Campo, confira o quadro, o instante de origem e a lista numerada.

**Limite de uso.** Confirme identidade do ativo, modelo, revisão, autorização e requisitos locais antes de qualquer intervenção. A mídia ajuda a localizar o contexto. Ela não confirma por si só a variante instalada. Consulte a partir de uma área segura.

## Computador

Baixe o ZIP da main e extraia por completo. Com Python 3.10 ou superior, abra INICIAR-WINDOWS.cmd ou execute `python3 scripts/site.py --open`. O navegador abre no próprio computador após verificar os lotes. Não é necessário Node para esse modo.

## Desenvolvimento

Use `npm ci`, depois `npm run build:site` e `python3 tests/site_browser.py` com Playwright e Chromium. A API local opcional requer catálogo próprio em private. O site estático funciona independentemente dela. O acervo aprovado é público. Preserve fora do versionamento novos arquivos privados, tokens e registros pessoais.

[Estado](PROJECT_STATUS.md) · [Matriz com 182 requisitos](docs/AUDIT_MATRIX.csv) · [Pesquisa de referência](docs/benchmark/) · [Evidências](docs/FIELD_RELEASE.md) · [Arquitetura](ARCHITECTURE.md)
