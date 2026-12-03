# TecnoPeças

**Aluno:** Lucas Rodrigues Morais  
**GitHub:** [LMoraiss](https://github.com/LMoraiss)

## Sobre o projeto

- **Público:** pequena assistência técnica que atende fogões, coifas, fornos elétricos e micro-ondas.
- **Problema:** dificuldade no controle de peças e no acompanhamento do andamento dos reparos.
- **Fora do escopo:** vendas, pagamentos, notas fiscais, login, integração com fornecedores e interface gráfica.

## Tecnologias

- Node.js (CommonJS)
- Persistência local em arquivos JSON
- Testes automatizados com `node:test`
- GitHub Actions para integração contínua (CI)

## Como executar

**Requisito:** Node.js 22 ou superior.

```bash
npm start
```

Os dados são armazenados localmente nos arquivos `data/parts.json` e `data/orders.json`.

## Como testar

```bash
npm test
npm run lint
npm run check
```

O comando `npm run check` executa a verificação de sintaxe e os testes automatizados.

## Estrutura do projeto

- `src/index.js`: interface de terminal.
- `src/services/`: regras de negócio.
- `src/repositories/`: persistência em JSON.
- `test/`: testes automatizados.
- `specs/`: requisitos, histórias e backlog.
- `docs/`: ADR, arquitetura, plano de teste e registros.
- `.github/`: CI, instruções e agentes de IA.

## Documentos

- [Requisitos e critérios](specs/requisitos.md)
- [Backlog](specs/backlog.md)
- [ADR-001](docs/adr/ADR-001-node-json-cli.md)
- [Arquitetura](docs/arquitetura.md)
- [Plano de teste](docs/plano-de-teste.md)
- [Registro de IA](docs/registro-ia.md)
- [Relatório de smells](docs/relatorio-smells.md)
- [Definição de pronto](docs/definicao-de-pronto.md)

## Definição de pronto

Uma história só pode ser considerada pronta quando atende a todos os seguintes critérios:

1. Os critérios de aceitação definidos na especificação foram implementados.
2. Os cenários válidos e inválidos relacionados à história possuem testes automatizados.
3. Os testes automatizados e a verificação de sintaxe são executados sem falhas.
4. Os dados são persistidos corretamente e permanecem disponíveis após reiniciar o sistema.
5. A implementação respeita a arquitetura e as decisões registradas no ADR.
6. O Pull Request possui descrição relacionada ao requisito, autorrevisão registrada e verificações da CI aprovadas.