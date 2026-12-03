
function normalizeCode(code) {
  return code.trim().toLowerCase();
}

class StockService {
  constructor(repository) {
    this.repository = repository;
  }

  listParts() {
    return this.repository.getAll();
  }

  createPart({ name, code, quantity }) {
    if (!name || !name.trim()) throw new Error('Nome da peça é obrigatório.');
    if (!code || !code.trim()) throw new Error('Código da peça é obrigatório.');
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error('Quantidade inicial deve ser um inteiro não negativo.');
    }

    const parts = this.repository.getAll();
    if (parts.some(part => normalizeCode(part.code) === normalizeCode(code))) {
      throw new Error('Já existe uma peça com este código.');
    }

    const part = {
      id: parts.length ? Math.max(...parts.map(item => item.id)) + 1 : 1,
      name: name.trim(),
      code: code.trim(),
      quantity
    };
    parts.push(part);
    this.repository.saveAll(parts);
    return part;
  }

  changeQuantity(code, amount, operation) {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new Error('A quantidade deve ser um inteiro maior que zero.');
    }
    if (!['entrada', 'saida'].includes(operation)) {
      throw new Error('Operação inválida.');
    }

    const parts = this.repository.getAll();
    const part = parts.find(item => normalizeCode(item.code) === normalizeCode(code));
    if (!part) throw new Error('Peça não encontrada.');

    if (operation === 'saida' && amount > part.quantity) {
      throw new Error('Estoque insuficiente.');
    }

    part.quantity += operation === 'entrada' ? amount : -amount;
    this.repository.saveAll(parts);
    return part;
  }

  consumePart(code, amount) {
    return this.changeQuantity(code, amount, 'saida');
  }
}

module.exports = StockService;
