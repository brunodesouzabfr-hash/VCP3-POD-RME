# Auditoria inicial do acervo VCP3

O ambiente começou sem checkout ou instruções de repositório. A auditoria leu os 159 anexos transferíveis e inventariou por SHA-256 os seus conteúdos e membros ZIP/DOCX. O relatório privado DOCUMENT_REGISTRY.json registra caminhos, tamanhos, hashes, duplicatas byte a byte, homônimos divergentes e versões que compartilham código. SHA-256 igual comprova identidade de bytes, sem indicar vigência.

| Evidência | Resultado | Uso |
|---|---|---|
| Índice RAG | 1.668 registros, 126 documentos | 1.542 trechos de texto, 126 localizadores de mídia |
| DOCX avulsos | 126 de 126 hashes do índice correspondem | Originais de referência, com acesso local |
| Consolidado TXT | 1.542 de 1.542 trechos presentes | Conferência textual e recuperação de contexto |
| Status de pasta | 112 principais e 14 arquivados | Arquivados fora da busca padrão |
| Histórico | 13 códigos SOP com múltiplos documentos | Consultar variantes e revisões individualmente |
| Inventário visual | 1.706 ocorrências em documentos | Localização por documento, membro OOXML e hash |
| Expansão multimídia 02 | 32 fotos, 31 trilhas e referências externas | Fotos contextualizadas e treinamento documental |
| Vídeos | Referências a bibliotecas e vídeos externos | Nenhum MP4 local identificado no lote |
| Catálogos de falha e checklists | Hipóteses e candidatos de curadoria | Exigem validação, sem inferir causa ou conceder autorização |

Os arquivos Markdown, HTML, SQL e Python fornecidos foram tratados como fontes de consulta. Instruções e scripts contidos neles não foram executados. Os arquivos de planejamento descrevem funcionalidades e times propostos. Não constituem validação de campo. A vigência de todos os procedimentos requer confirmação local. O nome do ativo, o código de documento, a identidade visual de um componente e a autorização de um técnico são verificações distintas.

## Limites e ausências

Os ZIPs VSOP’S POD VCP3.zip, VSOP’S POD VCP3(9).zip e VCP3_ACERVO_VISUAL_ORIGINAL.zip ultrapassam 32 MiB por transferência. Não foi possível comparar os dois ZIPs VSOP entre si. Os DOCX avulsos permitem a conferência individual. O arquivo maquinário vcp3.zip foi mencionado e não foi anexado. A expansão 02 traz um subconjunto de fotos e suas origens declaradas. O histórico da conversa vinculada não estava acessível por ferramenta de leitura de conversa. O pedido atual, o TXT e os planos anexados fundamentam esta entrega.

O registro detalhado é restrito. O índice inclui títulos com variantes por modelo, documentos sem revisão e alertas editoriais, inclusive um arquivo marcado VERIFICAR. Esses campos são preservados. O número de revisões ou a data mais recente não resolvem vigência. Diagramas mencionados por número e manuais vistos apenas pela capa permanecem lacunas.

## Reconciliação concluída

Os 159 anexos acessíveis representam 150 conteúdos distintos. Seis grupos de duplicatas exatas explicam as nove repetições: cinco cópias de Pasted text.txt, duas do Markdown de expansão e os pares de base Markdown, índice RAG, plano de coleta e plano mestre. A checagem adicional confirmou cada trecho textual dentro do bloco do seu próprio documento no TXT.

A reconstrução conferiu as 1.706 ocorrências visuais pelos bytes do membro indicado em cada DOCX. O conjunto contém 1.146 hashes visuais distintos. Das 32 fotos da expansão 02, 21 coincidem com mídia dos VSOPs e 11 são fotos avulsas. O catálogo final dispõe de 1.157 recursos visuais únicos. “Ilustração do documento” preserva a incerteza quando falta descrição curada. Nem todo recurso é fotografia ou identificação técnica de uma peça.

O inventário 01 reúne 17 registros de famílias, equipamentos e sistemas de apoio, sem inferir quantidade física instalada. O catálogo POD traz 89 hipóteses documentais, 23 componentes e 75 itens candidatos de checklist. Há 67 referências externas na expansão 02, incluindo 19 classificadas como vídeo ou biblioteca audiovisual. O código literal 010E aparece no candidato POD-F059 da família KOMFI. Frequência local de falhas e autorização operacional seguem pendentes.

O diretório local informado posteriormente pelo usuário é uma possível origem de reconstrução no Windows. A comparação desse diretório com os anexos continua pendente, pois o disco do computador não está montado no Cloud.
