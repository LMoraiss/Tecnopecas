# Arquitetura

```mermaid
flowchart TD
    U[Usuário] --> CLI[Interface de terminal - src/index.js]
    CLI --> SS[StockService]
    CLI --> OS[ServiceOrderService]
    OS --> SS
    SS --> PR[JsonRepository]
    OS --> OR[JsonRepository]
    PR --> PJ[(data/parts.json)]
    OR --> OJ[(data/orders.json)]
```

## Responsabilidades
- `src/index.js`: recebe entradas e apresenta resultados; não deve implementar regras de negócio.
- `src/services/stockService.js`: valida cadastro e movimentações de estoque.
- `src/services/serviceOrderService.js`: valida ordens, status e consumo de peças.
- `src/repositories/jsonRepository.js`: leitura e gravação dos arquivos JSON.
- `data/`: dados persistidos localmente.

O diagrama corresponde à implementação atual. As regras de negócio ficam nas classes de serviço, conforme ADR-001.
