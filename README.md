# Calculadora de Partidas Rankeadas

Desafio prático do curso **Formação Lógica de Programação** da DIO.

## Descrição

Programa em JavaScript (Node.js) que calcula o saldo de partidas rankeadas e determina o nível do jogador baseado na quantidade de vitórias.

## Tabela de Classificação

| Vitórias | Nível |
|----------|-------|
| 0 - 10 | Ferro |
| 11 - 20 | Bronze |
| 21 - 50 | Prata |
| 51 - 80 | Ouro |
| 81 - 90 | Diamante |
| 91 - 100 | Lendário |
| 101+ | Imortal |

> **Regra:** O nível é definido **apenas pelas vitórias** (não pelo saldo). Saldo = Vitórias - Derrotas.

## Pré-requisitos

- Node.js instalado (versão 14+ recomendada)
- npm (geralmente vem com Node.js)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd calculadora-rankeada

# Instale as dependências (apenas para modo interativo)
npm install
```

## Como Executar

```bash
# Testes automáticos (padrão, sem dependências)
npm test
# ou
node calculadora-rankeada.js

# Modo interativo (precisa: npm install prompt-sync)
npm start
# ou
node calculadora-rankeada.js --interativo
# ou
node calculadora-rankeada.js -i
```

## Exemplo de Uso

```bash
$ node calculadora-rankeada.js
=== Testes Automáticos ===

✓ Teste 1: 25V/5D → Saldo: 20, Nível: Prata
✓ Teste 2: 95V/10D → Saldo: 85, Nível: Lendário
✓ Teste 3: 8V/2D → Saldo: 6, Nível: Ferro
...
✓ Todos os testes passaram!
```

```bash
$ node calculadora-rankeada.js -i
=== Calculadora de Partidas Rankeadas ===

Digite a quantidade de vitórias: 25
Digite a quantidade de derrotas: 5

O Herói tem de saldo de 20 está no nível de Prata

Deseja consultar outro jogador? (s/n): n

Programa finalizado.
```

## Casos de Teste (Exemplos do Desafio)

| Vitórias | Derrotas | Saldo | Nível | Saída Esperada |
|----------|----------|-------|-------|----------------|
| 25 | 5 | 20 | Prata | O Herói tem de saldo de 20 está no nível de Prata |
| 95 | 10 | 85 | Lendário | O Herói tem de saldo de 85 está no nível de Lendário |
| 8 | 2 | 6 | Ferro | O Herói tem de saldo de 6 está no nível de Ferro |

## Validações

- Vitórias e derrotas devem ser números positivos
- Entrada não numérica lança erro
- Modo interativo trata erros e permite nova tentativa

## Conceitos Aplicados

- Variáveis (`const`, `let`)
- Operadores aritméticos (`-`), relacionais (`<=`, `>=`, `&&`), lógicos
- Laços de repetição (`for`, `while`)
- Estruturas de decisão (`if`, `else if`, `else`)
- Funções (declaração, parâmetros, retorno, modularização)
- Módulos (`module.exports`)
- Tratamento de erros (`try/catch`)

## Tecnologias

- JavaScript (Node.js)
- prompt-sync (apenas modo interativo, opcional)

## Licença

MIT