# Acervo real

[Galeria por família](galeria/README.md) · [Imagens e clipes](campo/) · [Índice de campo](campo/campo.json) · [Objetos por lote](manifesto.json) · [Referências de fontes](fontes.json)

Os lotes em partes preservam dados binários. No diretório raiz, execute `python scripts/site.py` para reconstituir e validar todos os 2.444 objetos em site/objects. Os originais e as miniaturas são endereçados pelo SHA-256. Use o mapeamento resources do catálogo para localizar uma referência no disco. O código falha se um hash divergir ou faltar um recurso.

A expansão multimídia complementar foi particionada para transmissão. Para juntar as quatro partes, execute neste diretório:

```python
from pathlib import Path
from zipfile import ZipFile
name = "VCP3_POD_ACERVO_MULTIMIDIA_02.zip"
parts = sorted(Path(".").glob(name + ".part*"))
assert len(parts) == 4
Path(name).write_bytes(b"".join(p.read_bytes() for p in parts))
with ZipFile(name) as archive:
    assert archive.testzip() is None
```

Diretórios e revisões do acervo são dados de consulta. Não executar scripts encontrados em materiais importados. As fontes auxiliares incluem 30 itens do diretório de fontes. Uma captura HTML de outro sistema contendo identificadores pessoais foi excluída. O conteúdo funcional do pacote está distribuído entre o repositório, a interface pré-compilada e estes arquivos, sem duplicar o ZIP principal do Drive. Consulte o guia de implantação na pasta docs.
