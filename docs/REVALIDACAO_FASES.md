# Revisão das seis fases

Base 03c8f3c. Os 182 critérios incluem os 176 originais e seis extensões. A matriz registra evidências anteriores. A revisão de código não substitui ensaios físicos.

| Fase | Situação |
|---|---|
| 01 | Credenciais individuais e dois papéis no piloto privado. SSO, autorização por recurso, retenção e trilha imutável pendentes. |
| 02 | Intro, logo, navegação e movimento reduzido com testes anteriores. Homologação física pendente. |
| 03 | Catálogo e referências existentes. Aplicabilidade e classificação visual integral dependem de revisão técnica. |
| 04 | Ronda e sincronização no piloto. Cálculo de vencimentos adicionado. Escala Marshall, OS persistentes, handover, peças e indicadores pendentes. |
| 05 | Busca lexical e treinamento existentes. Busca semântica, grafo, multimodal e integrações autorizadas pendentes. |
| 06 | Fila cifrada e idempotência no piloto. Instalação Android física, APK assinado e infraestrutura corporativa pendentes. |

O módulo scheduler calcula propostas, sem executar manutenção. A âncora é o primeiro vencimento. 04W equivale a 28 dias. MONTH preserva o dia original e limita ao último dia do mês quando necessário. Planos sem aprovação não geram propostas. IDs determinísticos exigem unicidade no futuro armazenamento. Não há integração automática com a interface.

Executar PYTHONPATH=. python -m unittest discover -s tests -p test_scheduler.py. Revisar a matriz, validar a versão instalada e implementar persistência transacional antes de promover OPS-05 a PASS.
