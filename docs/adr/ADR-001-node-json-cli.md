# ADR-001 — Aplicação local em Node.js com persistência JSON

- **Status:** Aceito
- **Data:** 03/12/2026

## Contexto
O projeto individual precisa ser pequeno, executável localmente e simples de testar. O escopo envolve cadastro de peças, movimentação de estoque e ordens de serviço. O requisito RNF-01 exige funcionamento sem internet e RNF-02 exige persistência entre execuções.

## Decisão
Usar Node.js, interface de terminal e arquivos JSON locais. Separar a interface, os serviços de regras de negócio e o repositório de dados.

## Alternativas consideradas
1. **Java:** atende ao escopo, mas exigiria configuração e familiaridade adicionais para este projeto.
2. **Node.js com banco de dados:** oferece consultas mais robustas, mas adiciona dependência e configuração desnecessárias ao MVP.
3. **Node.js com JSON:** simples, local e suficiente para o volume acadêmico esperado.

## Consequências
- Positivas: execução simples, sem internet; dados legíveis; testes dos serviços sem depender de banco externo.
- Negativas: JSON não oferece transações concorrentes nem consultas complexas; adequado apenas ao escopo pequeno.
- A separação em serviços permite testar as regras independentemente da interface.
- A persistência JSON atende RNF-01 e RNF-02. A implementação deve manter regras de estoque nos serviços, não na interface.
