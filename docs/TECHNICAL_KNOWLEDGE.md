# Soluções, VSOPs e segurança — 30/12/2026

Base inspecionada: main `74fb734a80e23f91a97a3caf0922d5d018d3fd0b`. Evolução incremental, sem trocar framework, IDs, catálogo ou a base de operações. Logo FR: arte oficial do repositório FrancoRomeu-APP, assets/brand/franco-romeu-logomark-main.svg, blob a6807d3d9473e73a15028b9ab67d3d13660eee76; incorporada ao bundle da intro, não carrega de um serviço externo.

## Inventário e reconciliação documental

- 17 famílias/sistemas, 126 documentos, 1.157 mídias, 89 hipóteses, 23 componentes e 31 trilhas existentes.
- Índice autorizado: 1.668 entradas, sendo 1.542 trechos e 126 localizadores ZIP. Todos os 1.542 textos correspondem literalmente ao catálogo. Os 126 hashes dos DOCX correspondem ao ZIP original e ao catálogo.
- Planilha suplementar: 72 pontos de coleta, 25 hipóteses e 182 IDs de pendência, os quais já existem na matriz; não duplicados. O parecer técnico de oito ativos é uma fonte secundária, não manual OEM. A OS anexada é um exemplo bloqueado, não uma ocorrência real.
- Enunciados de seis perguntas do treinamento recuperados via OCR de imagens da fonte. Ausência de gabarito, data de revisão e aplicabilidade. Nenhuma regra numérica ou intervalo foi assumido. Pergunta 3 não recuperada.
- Novo complemento estruturado deve ser gerado fora do repositório. Consulta somente em memória no navegador autorizado: não adiciona registros à base publicada. Não publicar os relatórios, planilha, índice, evidências ou arquivos de treinamento novos.

| Requisito | Fonte | Estado e alteração | Lacuna |
|---|---|---|---|
| Hierarquia e ativo | Inventário e auditoria | PARCIAL: ficha existente, campos de identificação e hierarquia no rascunho | Cadastro mestre, validação por unidade e responsável |
| Oito máquinas e apoio | Catálogo, dossiê rev. 01 | PARCIAL: filtro por família, preservação de Robatech/ESTA, GEBHARDT/Destacker, importação privada dos pontos e hipóteses | Séries/variantes, manuais e aceites; não inferir aplicação cruzada |
| Segurança de máquina | Treinamento e compilação | PARCIAL: fila das perguntas, categorias de perigo, identificação, anexos opcionais | Fonte e resposta oficial; revisão, validação em campo |
| LOTO | VSOPs e parecer | PARCIAL: registro de fontes candidatas, placard/revisão/método/documento; sem sequência inferida | Pontos físicos e autorização específica por tarefa |
| PM e corretiva | CMMS, OS exemplo, planilha, VSOP | PARCIAL: campos para leituras e contexto; relato de desvio por família; preservação scheduler | OS transacional, aprovação do plano, peças, validação de retorno |
| Conhecimento | RAG / DOCX / catálogo | PARCIAL: consulta direta, filtro de código literal e família, citações e trechos, histórico separado | Modelo generativo e integração externa não autorizados; validade local, métricas de recuperação |
| Evidências e acesso | Governança e diário | PARCIAL: rascunho IndexedDB opt-in, foto opcional, histórico local; modo privado usa diário autenticado existente | SSO/RBAC por recurso, retenção, registro técnico compartilhado, revisão e conflitos |
| Abertura FR | Arte FR existente | PASS no ensaio específico de abertura: logo original, crédito, sem eliminar a intro ou alterar temporizadores | Aparelhos físicos não testados |

## Uso

1. Na home, abrir **Soluções e VSOPs**; escolher família (ou abrir direto pela ficha). Buscar sintoma ou código exato; ver a hipótese e o trecho original com revisão, data e linhas. Procedimento/documento histórico fica em consulta histórica.
2. Em Segurança e pendências, registrar lacuna no aparelho autorizado. Identificação/fonte/revisão, autor declarado, responsável, evidência e foto opcional — tudo permanece pendente. Seleção de turno não é autenticação.
3. Para uso do complemento privado, executar `python scripts/reconcile_technical_sources.py --help` (dependência openpyxl). Fornecer os dez arquivos autorizados e caminho de saída externo ao checkout. Selecionar o arquivo pela função Importar complemento técnico privado. Não incluir a saída em commits, dist ou site.
4. Em caso de divergência, não existe liberação automática; encaminhar ao responsável. Não usar parâmetros do parecer como valores autorizados.

## Evidência de testes

- TypeScript/Vite: build concluído.
- `python -m unittest discover -s tests`: 13 testes aprovados, uma classe/ensaio do acervo privado ignorada por falta do diretório private; regressão do filtro de revogação/âncora incluída. Chromium executável alternativo usado devido a ausência do binário do sistema.
- `python -m tests.technical_browser` com catálogo aprovado e complemento privado em fixture local, não distribuição integral: abertura FR, sintoma, trecho original, código desconhecido, histórico, persistência, 320/390/1440px, importação e registro GEBHARDT. Nenhuma operação industrial.
- A fixture não contém todos os objetos originais de mídia nem valida a instalação PWA física; CI remota e publicação são verificações separadas.
