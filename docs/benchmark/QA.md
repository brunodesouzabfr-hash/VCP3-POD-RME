# Checklist de execução e aceite mobile

[Relatório](README.md) · [Matriz legível por máquina](MATRIZ.json) · [Requisitos originais](../AUDIT_MATRIX.json)

Cada caixa representa um teste de aceite pendente. Copiar a seção para a issue correspondente após buscar pelo ID. Marcar somente com SHA, versão, ambiente, captura ou log, esperado, observado e responsável. Não alterar a matriz original por inferência. PASS exige todos os ensaios, PARCIAL exige evidência de uma parte, FAIL indica divergência confirmada, BLOQUEADO indica dependência externa, NÃO VERIFICADO indica falta de ensaio e N/A exige justificativa.

**Ordem de execução** · P0 manter a separação de dados, homologar variantes e política de cópias, impedir instruções sem fonte. P1 executar onda 1 antes de ampliar a navegação. A proteção do diagnóstico é P0 antes de liberar qualquer fluxo técnico. A onda 2 depende de mapa validado e contrato de evidência. A onda 3 depende de cadastro de ativos, câmera e política de retenção. Enquanto o leitor não existir, usar entrada manual funcional em vez de botão inerte.

### Onda 1 · RME-001 · Ergonomia

**FAIL** · UX-63, UX-42, UX-41 · [Captura](evidencia/home-360.jpg)

Busca 44 px, corpo 16 px, mínimo detectado 9 px.

- [ ] Medir alvos interativos ≥48×48, corpo ≥16 e rótulos ≥12 px, inclusive chips e listas.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 1 · RME-002 · Início compacto

**FAIL** · UX-11, UX-15 · [Captura](evidencia/home-390.jpg)

0/3 atalhos em 360, 2/3 em 390 na main.

- [ ] Sem rolar, mostrar aviso sintético, busca e três atalhos acima da barra. Mover aviso de desenvolvimento para menu.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 1 · RME-003 · Busca tolerante

**PARCIAL** · UX-19, UX-18, RAG-01 · [Captura](evidencia/search0.jpg)

Consulta e filtros presentes. Faltam sugestões e histórico de termos.

- [ ] Usar “Equipamento, erro ou VSOP”. Testar acento, erro de digitação, código exato primeiro, sugestões por teclado, recentes apagáveis e zero resultados com rotas alternativas.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 2 · RME-004 · Barra inferior

**FAIL** · UX-64, UX-02 · [Captura](evidencia/home-360.jpg)

Quatro destinos. VSOPs ocupa o terceiro.

- [ ] Conferir Início, Busca, Escanear, Falha, Salvos nessa ordem. Preservar VSOPs na busca e no início. Voltar restaura o contexto.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 2 · RME-005 · Foto e lista

**PARCIAL** · VIS-04, VIS-05, VIS-10 · [Captura](evidencia/equipment.jpg)

Ficha disponível, sem prova de pins em imagem real na demo.

- [ ] Com fixture autorizada comparar IDs, foco e resultado de cada pin e linha. Testar zoom, teclado e abas Função, Falhas, VSOPs. Sem foto, declarar lacuna.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 2 · RME-006 · Diagnóstico por etapas

**PARCIAL** · DIA-03, UX-69 · [Captura](evidencia/diagnosis.jpg)

Aviso e formulário único. Sem prova de bloqueio por etapa.

- [ ] Uma pergunta por vez com Não sei. Tentar link direto, revisão vencida e modelo divergente. Bloquear instrução, mostrar restrições e escalonamento. Aceite de aviso não libera execução.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 3 · RME-007 · Scanner de ativo

**FAIL** · AST-02, UX-15 · [Captura](evidencia/home-390.jpg)

Entrada direta ausente na barra. Hardware não ensaiado.

- [ ] Da leitura válida à ficha em até 2 s. Negar câmera, testar ID desconhecido, duplicado, URL externa e digitação manual. Não navegar para URL lida.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

### Onda 3 · RME-008 · Cópias offline

**PARCIAL** · TEC-02, UX-57 · [Captura](evidencia/offline.jpg)

Tela de cópias textuais, sem timestamp de gravação no modelo examinado.

- [ ] Salvar, reiniciar sem rede e conferir inventário por módulo, data local, revisão e expiração. Simular revogação ao reconectar, erro de espaço e remoção.
- [ ] Repetir em 360×640 e 390×844, anexar evidências e verificar regressão em 1440×960.

## Testes transversais

- [x] Compilar as duas demos e registrar geometria em Chromium.
- [x] Conferir no app publicado o caminho de exemplo até DEMO-C01.
- [x] Filtrar VIS-08 na branch da introdução. GOV-13 continua PARCIAL nesta análise, pois o filtro funciona, mas falta rastreabilidade completa da fonte no recorte.
- [ ] Introdução · confrontar com o original autorizado, validar VCP3–GRU9, Cajamar, SP, Brasil, alto contraste, movimento reduzido, pular, falha, expiração e ausência de atraso artificial. Não trocar ícones até aprovar o ativo.
- [ ] Teclado, TalkBack, foco ao voltar, 200%, rotação, luz variável e uso com luvas em ambiente seguro. Testar temas claro e escuro.
- [ ] Simular câmera interrompida, retorno do segundo plano e reenvio duplicado. Preservar rascunho, uma única ocorrência e estado de envio explícito.
- [ ] Para cada ativo, validar identidade, permissão da mídia, versão, trecho exato, restrição e caso de abstenção. Falha crítica interrompe homologação.
- [ ] Testar com 3–5 técnicos autorizados, alternar versão inicial e proposta, mesma tarefa com códigos diferentes. Registrar toques, duração, erros, retornos e sucesso sem ajuda. Meta de até três toques para localizar a fonte, sem remover verificações. Publicar contagens individuais anonimizadas e mediana, sem generalizar.
- [ ] Próxima sessão autorizada de código · revisar matriz, executar um item elegível, registrar teste e reversão ou descrever bloqueador, responsável e condição para retomada.
