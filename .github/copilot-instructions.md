# Instruções do projeto — TecnoPeças

## Objetivo
Sistema local de terminal para estoque de peças e ordens de serviço de fogões, coifas, fornos elétricos e micro-ondas.

## Arquitetura obrigatória
- Node.js CommonJS.
- `src/index.js` é apenas interface de terminal.
- Regras de negócio em `src/services/`.
- Persistência em `src/repositories/jsonRepository.js` e arquivos JSON em `data/`.
- Respeitar ADR-001: execução local, sem dependência de internet ou banco externo.

## Convenções
- Nomes de variáveis e funções em inglês, mensagens ao usuário em português.
- Erros de validação devem lançar `Error` com mensagem clara.
- Não duplicar regras de negócio na interface.
- Manter testes com `node:test` em `test/`.
- Relacionar testes aos IDs RF/RN no nome ou descrição.

## Comandos
- `npm start`: executar.
- `npm test`: testes.
- `npm run lint`: verificação de sintaxe.
- `npm run check`: lint e testes.

## Restrições
- Implementar uma história por vez.
- Antes de alterar código, identificar HU/RF/RN atendidos.
- Não adicionar bibliotecas sem justificar.
- Não remover ou enfraquecer testes para fazê-los passar.
- Não registrar senhas, tokens ou dados pessoais reais.
- Não alterar escopo sem atualizar a especificação e discutir consequências.
