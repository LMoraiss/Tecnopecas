const test = require('node:test');
const assert = require('node:assert/strict');
const StockService = require('../src/services/stockService');

function memoryRepository(initial = []) {
  let items = structuredClone(initial);
  return {
    getAll: () => structuredClone(items),
    saveAll: value => { items = structuredClone(value); }
  };
}

test('RF-01 cadastra peça válida', () => {
  const service = new StockService(memoryRepository());
  const part = service.createPart({ name: 'Resistência', code: 'RES1', quantity: 5 });
  assert.equal(part.quantity, 5);
});

test('RN-02 rejeita código duplicado', () => {
  const service = new StockService(memoryRepository([{ id: 1, name: 'Resistência', code: 'RES1', quantity: 5 }]));
  assert.throws(() => service.createPart({ name: 'Outra', code: 'res1', quantity: 1 }), /código/);
});

test('RN-03 rejeita quantidade inicial negativa', () => {
  const service = new StockService(memoryRepository());
  assert.throws(() => service.createPart({ name: 'Peça', code: 'P1', quantity: -1 }), /não negativo/);
});

test('RF-03 registra entrada', () => {
  const service = new StockService(memoryRepository([{ id: 1, name: 'Peça', code: 'P1', quantity: 2 }]));
  assert.equal(service.changeQuantity('P1', 3, 'entrada').quantity, 5);
});

test('RN-04 rejeita saída maior que o estoque', () => {
  const service = new StockService(memoryRepository([{ id: 1, name: 'Peça', code: 'P1', quantity: 2 }]));
  assert.throws(() => service.changeQuantity('P1', 3, 'saida'), /insuficiente/);
});

test('rejeita movimentação com quantidade zero', () => {
  const service = new StockService(memoryRepository([{ id: 1, name: 'Peça', code: 'P1', quantity: 2 }]));
  assert.throws(() => service.changeQuantity('P1', 0, 'saida'), /maior que zero/);
});

test('RF-04 localiza peça mesmo com espaços extras no código', () => {
  const service = new StockService(
    memoryRepository([
      { id: 1, name: 'Resistência', code: 'RES1', quantity: 5 }
    ])
  );

  service.changeQuantity(' RES1 ', 2, 'saida');

  const parts = service.listParts();

  assert.equal(parts[0].quantity, 3);
});
