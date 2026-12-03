# Especificação — TecnoPeças

## Objetivo e escopo
Sistema local de terminal para uma pequena assistência técnica que atende fogões, coifas, fornos elétricos e micro-ondas. Controla peças, movimentações de estoque e ordens de serviço. Não contempla vendas, pagamentos, emissão fiscal, login, fornecedores ou interface gráfica.

## Requisitos funcionais
- **RF-01:** cadastrar peças com nome, código e quantidade inicial.
- **RF-02:** consultar peças cadastradas.
- **RF-03:** registrar entradas de peças.
- **RF-04:** registrar saídas de peças.
- **RF-05:** cadastrar ordens de serviço com cliente, aparelho e defeito relatado.
- **RF-06:** consultar ordens de serviço.
- **RF-07:** atualizar status das ordens.
- **RF-08:** registrar peças utilizadas em uma ordem e descontar automaticamente do estoque.

## Regras de negócio
- **RN-01:** nome e código da peça são obrigatórios.
- **RN-02:** código de peça é único, sem diferenciar maiúsculas de minúsculas.
- **RN-03:** quantidade inicial não pode ser negativa.
- **RN-04:** quantidade em estoque nunca pode ficar negativa; saída precisa ser menor ou igual ao saldo.
- **RN-05:** cada ordem recebe identificador único.
- **RN-06:** quantidade movimentada deve ser inteiro positivo.
- **RN-07:** não se adicionam peças a ordens concluídas ou entregues.
- **RN-08:** aparelho deve ser Fogão, Coifa, Forno elétrico ou Micro-ondas.
- **RN-09:** status segue a ordem Recebida → Em diagnóstico → Em reparo → Concluída → Entregue; não pode retroceder.

## Requisitos não funcionais
- **RNF-01:** execução local, sem conexão com internet.
- **RNF-02:** dados persistidos em arquivos JSON e mantidos após reiniciar o programa.
- **RNF-03:** operações inválidas apresentam mensagem compreensível.
- **RNF-04:** aplicação desenvolvida em Node.js.
- **RNF-05:** em ambiente de desenvolvimento e com até 1.000 peças e 1.000 ordens, cadastro, consulta e movimentação devem responder em até 1 segundo. A medição é manual/automatizável em teste de desempenho futuro; não é garantida por este MVP.

## Histórias e critérios de aceitação

### HU-01 — Cadastrar e consultar peças (RF-01, RF-02)
Como funcionário, quero cadastrar e consultar peças para controlar o estoque.
- Dado nome, código e quantidade inteira não negativa, a peça é cadastrada.
- Nome/código vazio, quantidade negativa ou código duplicado são rejeitados.
- A peça cadastrada aparece na consulta.

### HU-02 — Movimentar estoque (RF-03, RF-04)
Como funcionário, quero registrar entradas e saídas para manter o saldo correto.
- Entrada de inteiro positivo aumenta o saldo.
- Saída de inteiro positivo até o saldo disponível diminui o saldo.
- Quantidade zero/negativa, peça inexistente ou saída acima do saldo são rejeitadas.
- O saldo permanece persistido após reiniciar o programa.

### HU-03 — Abrir ordem de serviço (RF-05, RF-06)
Como funcionário, quero registrar o aparelho recebido e o defeito informado.
- Cliente e defeito são obrigatórios.
- O aparelho deve pertencer à lista permitida.
- A ordem recebe ID único e status inicial Recebida.
- A ordem aparece na consulta.

### HU-04 — Registrar peças utilizadas (RF-08)
Como técnico, quero registrar peças usadas para atualizar o estoque.
- Ordem e peça precisam existir.
- Quantidade deve ser inteira e positiva.
- Consumo maior que o saldo é rejeitado sem alterar o estoque.
- Consumo válido reduz o estoque e fica registrado na ordem.
- Ordens concluídas/entregues não aceitam consumo.

### HU-05 — Acompanhar ordem (RF-07)
Como funcionário, quero consultar e atualizar o andamento.
- A consulta mostra ID, cliente, aparelho, defeito e status.
- Status permitido é um dos cinco estados definidos.
- Não é permitido retroceder o status.
