# Modelo de conhecimento

As definições para consumidores estão em knowledge/schemas/knowledge.schema.json. O contrato OpenAPI contém as mesmas estruturas. Campos adicionais de origem são conservados. O identificador documental Dnnn corresponde ao registro do índice fornecido e não ao número do VSOP.

| Entidade | Identificador e relações |
|---|---|
| Família de equipamento | id do inventário 01_ATIVOS, fabricante, modelo declarado, função, evidência de identificação, asset_tag opcional |
| Documento | Dnnn, caminho DOCX, SHA-256, família, código, data e revisão conforme fonte, estado de pasta, alertas, versões do mesmo código |
| Trecho | chunk_id do RAG, documento pai, seção, linhas locais quando fornecidas e texto preservado |
| Mídia | media_id do índice ou identificador de foto de campo, SHA-256, documento(s), grupos, arquivo interno e parágrafo XML no manifesto |
| Modo de falha | POD-Fnnn, sintoma, família, hipóteses, evidência sugerida, referências temáticas, código literal quando documentado |
| Componente | POD-Pnnn, família, descrição, referência e coleta pendente. Part number pode ser nulo |
| Treinamento | TR02-nnn, contexto geral, observação segura, escalonamento, documentos locais e IDs externos |
| Importação | X- seguido dos primeiros 32 caracteres do hash de conteúdo. Banco conserva SHA-256 integral e origem |
| Citação | documento, SOP, revisão/data disponíveis, seção, trecho e linhas. O ID de trecho substitui numeração de página ambígua |

DOCUMENT_REGISTRY.json registra arquivos e membros. duplicates agrupa ocorrências do mesmo hash. divergent_names compara nomes finais em diferentes contextos, inclusive partes internas genéricas de Office. same_code_versions identifica códigos com mais de um documento. MEDIA_MANIFEST.json conserva ocorrências visuais e recursos únicos. A presença de determinada imagem no documento indica relação de origem. A identificação de componente depende de curadoria independente.

Os esquemas preservam campos nulos. Não derivar revisões, modelos, part numbers, sequências físicas ou alarmes a partir de ausência de valor. A referência de âncora visual pode ser contextual e não equivale a uma instrução de manutenção.
