# Relatório de code smells e refatoração

## Inspeção inicial
Pontos a observar na implementação:
- **Responsabilidade misturada:** evitar regras de negócio diretamente no menu do terminal.
- **Duplicação de validação:** centralizar validações de estoque nos serviços.
- **Números e textos mágicos:** manter listas de aparelhos e status em constantes.
- **Métodos extensos:** dividir fluxos de interface em funções menores se crescerem.

## Refatoração registrada
A implementação separa a interface (`src/index.js`), regras de estoque (`StockService`), regras de ordens (`ServiceOrderService`) e persistência (`JsonRepository`). As listas de aparelhos e status são constantes do serviço de ordens, evitando repetir esses valores em diferentes pontos.

## Evidência obrigatória antes da entrega
1. Compare a versão anterior e posterior da refatoração no Git (`git diff`).
2. Registre aqui qual trecho foi refatorado e por quê.
3. Execute `npm run check` depois da alteração e anote a saída real.
4. Não declare testes aprovados sem tê-los executado.
