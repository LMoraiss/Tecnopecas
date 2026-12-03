const path = require('node:path');
const readline = require('node:readline');
const JsonRepository = require('./repositories/jsonRepository');
const StockService = require('./services/stockService');
const ServiceOrderService = require('./services/serviceOrderService');

const dataDir = path.join(__dirname, '..', 'data');
const stock = new StockService(new JsonRepository(path.join(dataDir, 'parts.json')));
const orders = new ServiceOrderService(
  new JsonRepository(path.join(dataDir, 'orders.json')),
  stock
);
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask(question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer.trim())));
}

async function main() {
  console.log('\\n=== TecnoPeças ===');
  let running = true;
  while (running) {
    console.log('\\n1 Cadastrar peça | 2 Listar peças | 3 Entrada | 4 Saída');
    console.log('5 Abrir ordem | 6 Listar ordens | 7 Atualizar status | 8 Registrar peça usada | 0 Sair');
    const option = await ask('Escolha: ');
    try {
      switch (option) {
        case '1': {
          const name = await ask('Nome: ');
          const code = await ask('Código: ');
          const quantity = Number(await ask('Quantidade inicial: '));
          console.log('Peça cadastrada:', stock.createPart({ name, code, quantity }));
          break;
        }
        case '2':
          console.table(stock.listParts());
          break;
        case '3':
        case '4': {
          const code = await ask('Código da peça: ');
          const amount = Number(await ask('Quantidade: '));
          console.log('Estoque atualizado:', stock.changeQuantity(code, amount, option === '3' ? 'entrada' : 'saida'));
          break;
        }
        case '5': {
          const customer = await ask('Cliente: ');
          console.log('Tipos: Fogão, Coifa, Forno elétrico, Micro-ondas');
          const appliance = await ask('Eletrodoméstico: ');
          const reportedDefect = await ask('Defeito relatado: ');
          console.log('Ordem criada:', orders.createOrder({ customer, appliance, reportedDefect }));
          break;
        }
        case '6':
          console.table(orders.listOrders());
          break;
        case '7': {
          const id = Number(await ask('ID da ordem: '));
          console.log('Status: Recebida, Em diagnóstico, Em reparo, Concluída, Entregue');
          const status = await ask('Novo status: ');
          console.log('Ordem atualizada:', orders.updateStatus(id, status));
          break;
        }
        case '8': {
          const id = Number(await ask('ID da ordem: '));
          const code = await ask('Código da peça: ');
          const quantity = Number(await ask('Quantidade utilizada: '));
          console.log('Consumo registrado:', orders.addPart(id, code, quantity));
          break;
        }
        case '0':
          running = false;
          break;
        default:
          console.log('Opção inválida.');
      }
    } catch (error) {
      console.log('Erro:', error.message);
    }
  }
  rl.close();
}

main();
