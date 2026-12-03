# Registro de uso de IA

Este documento registra as principais utilizações de IA durante o desenvolvimento do TecnoPeças. As sugestões foram analisadas pelo aluno antes de serem incorporadas ao projeto.

| Data | Tarefa | Pedido feito | Resultado aceito/rejeitado/corrigido e motivo | Consumo aproximado |
|---|---|---|---|---|
| 03/12/2026 | Planejamento e estrutura inicial | Apoiar a definição do escopo, requisitos, arquitetura e estrutura inicial do projeto. | Estrutura inicial aceita como ponto de partida. Os requisitos e as decisões foram revisados para manter o escopo adequado ao projeto individual. | Não disponibilizado pela ferramenta. |
| 03/12/2026 | Correção de formatação do terminal (PR #1) | Identificar e corrigir quebras de linha que estavam sendo exibidas incorretamente no menu. | Correção de `\\n` para `\n` aceita. Durante a revisão, foi identificado que um arquivo de dados havia sido removido indevidamente. A alteração foi revertida antes da integração. | Não disponibilizado pela ferramenta. |
| 03/12/2026 | Testes de transição de status (PR #2) | Analisar as transições de status das ordens de serviço e melhorar a cobertura dos testes. | A implementação existente já impedia saltos de etapas. Em vez de alterar código que já atendia à regra, foram adicionados testes para validar a transição correta e rejeitar saltos de etapas. | Não disponibilizado pela ferramenta. |
| 03/12/2026 | Refatoração da normalização de códigos (PR #3) | Identificar duplicação na comparação de códigos de peças e propor uma refatoração. | Sugestão aceita: criação da função `normalizeCode()`, utilizada no cadastro e na busca de peças. Foi adicionado um teste para verificar códigos com espaços extras. | Não disponibilizado pela ferramenta. |
| 03/12/2026 | Revisão do PR #3 pelo agente revisor | Verificar a implementação, os testes e possíveis regressões em comparação com `main`. | Na primeira avaliação, o agente apontou que o teste não verificava a persistência do estoque e estava associado ao requisito incorreto. Os dois apontamentos foram aceitos e corrigidos. Na segunda avaliação, o agente confirmou as correções e manteve a recomendação de aprovação. | Não disponibilizado pela ferramenta. |
| 03/12/2026 | Revisões e documentação da entrega | Apoiar a elaboração das autorrevisões, comentários dos PRs e conferência dos documentos exigidos pelo professor. | Sugestões utilizadas como apoio, com revisão do conteúdo pelo aluno. O README foi atualizado para incluir identificação, escopo, instruções de execução, testes e definição de pronto. | Não disponibilizado pela ferramenta. |

## Decisões do aluno

- O escopo foi limitado ao controle de estoque e às ordens de serviço.
- Os aparelhos atendidos são fogões, coifas, fornos elétricos e micro-ondas.
- A escolha por Node.js e persistência em JSON foi registrada no ADR-001.
- Quando uma implementação já atendia à regra, foram priorizados testes em vez de alterações desnecessárias no código.
- Os apontamentos do agente revisor foram analisados individualmente. As correções consideradas pertinentes foram aplicadas antes da aprovação do PR.
- As sugestões da IA não foram incorporadas automaticamente: o aluno avaliou as alterações, executou os testes e decidiu o que integrar.

**Observação sobre consumo:** a ferramenta não disponibilizou dados individuais de consumo por tarefa. Por esse motivo, os valores não foram estimados artificialmente.
