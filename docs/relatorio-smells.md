# Relatório de code smells e refatoração

## 1. Code smell identificado

Durante a revisão do código de `src/services/stockService.js`, foi identificada duplicação e inconsistência na normalização dos códigos das peças.

Na implementação anterior, a comparação de códigos no cadastro removia espaços extras e convertia os caracteres para minúsculas. Já na busca de peças para movimentação de estoque, a comparação não removia os espaços extras.

Isso poderia fazer com que um código válido não fosse localizado quando informado com espaços antes ou depois do texto. Além disso, a lógica de normalização estava repetida em diferentes operações.

## 2. Refatoração realizada

Foi criada a função auxiliar `normalizeCode()`:

```javascript
function normalizeCode(code) {
  return code.trim().toLowerCase();
}