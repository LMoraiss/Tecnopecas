# Plano de teste — TecnoPeças

## Objetivo
Verificar os critérios de aceitação de HU-01 a HU-05 e garantir que as regras rejeitem operações inválidas.

## Estratégia
Testes automatizados com `node:test`, executados por `npm test`. Repositórios em memória isolam os testes dos arquivos reais. A persistência JSON é exercitada manualmente ao executar o sistema, cadastrar dados, encerrar e abrir novamente.

## Casos principais
| História/regra | Cenário válido | Cenário recusado |
|---|---|---|
| HU-01 / RN-02 | Cadastrar peça com código novo | Rejeitar código duplicado |
| HU-01 / RN-03 | Quantidade inicial zero ou positiva | Rejeitar quantidade negativa |
| HU-02 / RN-04 | Entrada e saída dentro do saldo | Rejeitar saída acima do saldo |
| HU-02 / RN-06 | Movimentar quantidade positiva | Rejeitar zero |
| HU-03 / RN-08 | Criar ordem para Fogão | Rejeitar aparelho fora da lista |
| HU-04 / RN-07 | Consumir peça em ordem em reparo | Rejeitar consumo em ordem concluída |
| HU-04 / RN-04 | Consumo reduz saldo | Rejeitar consumo sem saldo suficiente |
| HU-05 / RN-09 | Avançar status | Rejeitar retrocesso |

## Execução
- `npm test`: executa testes automatizados.
- `npm run lint`: verifica sintaxe dos arquivos principais.
- `npm run check`: executa lint e testes.

## Critério de saída
Todos os testes devem passar localmente e na CI. Nenhum teste deve ser desativado para obter aprovação.
