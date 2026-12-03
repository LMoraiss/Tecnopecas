const test = require('node:test');
const assert = require('node:assert/strict');
const StockService = require('../src/services/stockService');
const ServiceOrderService = require('../src/services/serviceOrderService');

function memoryRepository(initial = []) {
  let items = structuredClone(initial);
  return {
    getAll: () => structuredClone(items),
    saveAll: value => { items = structuredClone(value); }
  };
}

test('RF-05 cria ordem com status inicial Recebida', () => {
  const service = new ServiceOrderService(memoryRepository(), {});
  const order = service.createOrder({ customer: 'Ana', appliance: 'Fogão', reportedDefect: 'Não acende' });
  assert.equal(order.status, 'Recebida');
  assert.equal(order.id, 1);
});

test('RN-08 rejeita tipo de aparelho não permitido', () => {
  const service = new ServiceOrderService(memoryRepository(), {});
  assert.throws(() => service.createOrder({ customer: 'Ana', appliance: 'Geladeira', reportedDefect: 'Falha' }), /inválido/);
});

test('RN-05 não permite voltar status', () => {
  const repo = memoryRepository([{ id: 1, customer: 'Ana', appliance: 'Fogão', reportedDefect: 'Falha', status: 'Em reparo', partsUsed: [] }]);
  const service = new ServiceOrderService(repo, {});
  assert.throws(() => service.updateStatus(1, 'Recebida'), /próximo status/);
});

test('RN-05 permite avançar para o próximo status', () => {
  const repo = memoryRepository([
    {
      id: 1,
      customer: 'Ana',
      appliance: 'Fogão',
      reportedDefect: 'Falha',
      status: 'Recebida',
      partsUsed: []
    }
  ]);

  const service = new ServiceOrderService(repo, {});
  const order = service.updateStatus(1, 'Em diagnóstico');

  assert.equal(order.status, 'Em diagnóstico');
});

test('RN-05 não permite pular etapas do atendimento', () => {
  const repo = memoryRepository([
    {
      id: 1,
      customer: 'Ana',
      appliance: 'Fogão',
      reportedDefect: 'Falha',
      status: 'Recebida',
      partsUsed: []
    }
  ]);

  const service = new ServiceOrderService(repo, {});

  assert.throws(
    () => service.updateStatus(1, 'Entregue'),
    /próximo status/
  );

  assert.equal(service.listOrders()[0].status, 'Recebida');
});

test('RF-08 registra peça e desconta estoque', () => {
  const stock = new StockService(memoryRepository([{ id: 1, name: 'Válvula', code: 'VAL1', quantity: 4 }]));
  const orderRepo = memoryRepository([{ id: 1, customer: 'Ana', appliance: 'Fogão', reportedDefect: 'Falha', status: 'Em reparo', partsUsed: [] }]);
  const service = new ServiceOrderService(orderRepo, stock);
  service.addPart(1, 'VAL1', 2);
  assert.equal(stock.listParts()[0].quantity, 2);
  assert.equal(service.listOrders()[0].partsUsed[0].quantity, 2);
});

test('RN-07 rejeita consumo em ordem concluída', () => {
  const stock = new StockService(memoryRepository([{ id: 1, name: 'Válvula', code: 'VAL1', quantity: 4 }]));
  const orderRepo = memoryRepository([{ id: 1, customer: 'Ana', appliance: 'Fogão', reportedDefect: 'Falha', status: 'Concluída', partsUsed: [] }]);
  const service = new ServiceOrderService(orderRepo, stock);
  assert.throws(() => service.addPart(1, 'VAL1', 1), /concluída/);
  assert.equal(stock.listParts()[0].quantity, 4);
});


test('RN-04 rejeita consumo acima do estoque sem alterar saldo', () => {
  const stock = new StockService(memoryRepository([{ id: 1, name: 'Válvula', code: 'VAL1', quantity: 1 }]));
  const orderRepo = memoryRepository([{ id: 1, customer: 'Ana', appliance: 'Fogão', reportedDefect: 'Falha', status: 'Em reparo', partsUsed: [] }]);
  const service = new ServiceOrderService(orderRepo, stock);
  assert.throws(() => service.addPart(1, 'VAL1', 2), /insuficiente/);
  assert.equal(stock.listParts()[0].quantity, 1);
});
