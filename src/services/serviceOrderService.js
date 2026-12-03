const APPLIANCES = ['Fogão', 'Coifa', 'Forno elétrico', 'Micro-ondas'];
const STATUSES = ['Recebida', 'Em diagnóstico', 'Em reparo', 'Concluída', 'Entregue'];

class ServiceOrderService {
  constructor(orderRepository, stockService) {
    this.orderRepository = orderRepository;
    this.stockService = stockService;
  }

  listOrders() {
    return this.orderRepository.getAll();
  }

  createOrder({ customer, appliance, reportedDefect }) {
    if (!customer || !customer.trim()) throw new Error('Nome do cliente é obrigatório.');
    if (!reportedDefect || !reportedDefect.trim()) throw new Error('Defeito relatado é obrigatório.');
    if (!APPLIANCES.includes(appliance)) throw new Error('Tipo de eletrodoméstico inválido.');

    const orders = this.orderRepository.getAll();
    const order = {
      id: orders.length ? Math.max(...orders.map(item => item.id)) + 1 : 1,
      customer: customer.trim(),
      appliance,
      reportedDefect: reportedDefect.trim(),
      status: 'Recebida',
      partsUsed: []
    };
    orders.push(order);
    this.orderRepository.saveAll(orders);
    return order;
  }

  updateStatus(orderId, newStatus) {
    if (!STATUSES.includes(newStatus)) throw new Error('Status inválido.');
    const orders = this.orderRepository.getAll();
    const order = orders.find(item => item.id === orderId);
    if (!order) throw new Error('Ordem de serviço não encontrada.');

    const currentIndex = STATUSES.indexOf(order.status);
    const nextIndex = STATUSES.indexOf(newStatus);
    if (nextIndex !== currentIndex + 1) throw new Error('A ordem deve avançar exatamente para o próximo status.');
    order.status = newStatus;
    this.orderRepository.saveAll(orders);
    return order;
  }

  addPart(orderId, partCode, quantity) {
    const orders = this.orderRepository.getAll();
    const order = orders.find(item => item.id === orderId);
    if (!order) throw new Error('Ordem de serviço não encontrada.');
    if (order.status === 'Concluída' || order.status === 'Entregue') {
      throw new Error('Não é permitido adicionar peças a uma ordem concluída ou entregue.');
    }

    // Primeiro valida e atualiza o estoque; só registra o consumo depois do sucesso.
    const updatedPart = this.stockService.consumePart(partCode, quantity);
    const existing = order.partsUsed.find(item => item.code === updatedPart.code);
    if (existing) existing.quantity += quantity;
    else order.partsUsed.push({ code: updatedPart.code, name: updatedPart.name, quantity });

    this.orderRepository.saveAll(orders);
    return order;
  }
}

ServiceOrderService.APPLIANCES = APPLIANCES;
ServiceOrderService.STATUSES = STATUSES;
module.exports = ServiceOrderService;
