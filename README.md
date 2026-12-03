# TecnoPeças

**Aluno:** Lucas Rodrigues Morais  
**GitHub:** PREENCHER_COM_SEU_USUARIO

Sistema local para uma pequena assistência técnica que atende fogões, coifas, fornos elétricos e micro-ondas. O problema tratado é o controle de peças e do andamento dos reparos. Não fazem parte do escopo vendas, pagamentos, notas fiscais, login ou interface gráfica.

## Tecnologias
- Node.js (CommonJS)
- Persistência local em JSON
- Testes com `node:test`
- GitHub Actions para CI

## Como executar
Requisito: Node.js 22 ou superior.

```bash
npm start
```

Os arquivos de dados são criados em `data/parts.json` e `data/orders.json`.

## Como testar
```bash
npm test
npm run lint
npm run check
```

## Estrutura
- `src/index.js`: interface de terminal.
- `src/services/`: regras de negócio.
- `src/repositories/`: persistência JSON.
- `test/`: testes automatizados.
- `specs/`: requisitos, histórias e backlog.
- `docs/`: ADR, arquitetura, plano de teste e registros.
- `.github/`: CI e instruções/agentes.

## Documentos
- [Requisitos e critérios](specs/requisitos.md)
- [Backlog](specs/backlog.md)
- [ADR-001](docs/adr/ADR-001-node-json-cli.md)
- [Arquitetura](docs/arquitetura.md)
- [Plano de teste](docs/plano-de-teste.md)
- [Registro de IA](docs/registro-ia.md)
- [Relatório de smells](docs/relatorio-smells.md)

## Definição de pronto
Consulte [docs/definicao-de-pronto.md](docs/definicao-de-pronto.md). Uma história está pronta quando os critérios são implementados, testes válidos e recusados passam, a arquitetura é respeitada e o PR contém autorrevisão.

## Observação
Este é um projeto acadêmico. Antes da entrega, o aluno deve executar os comandos, revisar o código, completar o usuário GitHub, atualizar o registro de IA e publicar PRs reais com autorrevisão e parecer real do agente revisor.
