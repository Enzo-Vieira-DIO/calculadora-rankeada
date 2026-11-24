// Calculadora de Partidas Rankeadas - Desafio DIO
// Conceitos aplicados: variáveis, operadores, laços, decisões, funções

// Função principal: calcula saldo e determina nível baseado nas vitórias
function calcularNivelRankeada(vitorias, derrotas) {
    // Operador aritmético: subtração para calcular saldo
    const saldo = vitorias - derrotas;

    // Estruturas de decisão (if/else if/else) para determinar nível
    // Nível baseado APENAS nas vitórias (não no saldo)
    let nivel;
    if (vitorias <= 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    // Retorna objeto com saldo e nível
    return { saldo, nivel };
}

// Função de exibição: separa responsabilidade de cálculo da exibição
function exibirResultado(saldo, nivel) {
    console.log(`O Herói tem de saldo de ${saldo} está no nível de ${nivel}`);
}

// Função de validação: garante entrada válida (números positivos, não-NaN)
function validarEntrada(valor, nomeCampo) {
    const num = Number(valor);
    if (isNaN(num) || num < 0) {
        throw new Error(`${nomeCampo} deve ser um número positivo válido. Recebido: ${valor}`);
    }
    return num;
}

// Versão interativa usando prompt-sync (bonus)
function executarModoInterativo() {
    let promptSync;
    try {
        promptSync = require("prompt-sync")();
    } catch {
        console.log("prompt-sync não instalado. Execute: npm install prompt-sync");
        console.log("Rodando testes automáticos...\n");
        executarTestes();
        return;
    }

    console.log("=== Calculadora de Partidas Rankeadas ===\n");

    // Laço de repetição (while) para permitir múltiplas consultas
    let continuar = true;
    while (continuar) {
        try {
            const vitoriasInput = promptSync("Digite a quantidade de vitórias: ");
            const derrotasInput = promptSync("Digite a quantidade de derrotas: ");

            // Validação de entrada
            const vitorias = validarEntrada(vitoriasInput, "Vitórias");
            const derrotas = validarEntrada(derrotasInput, "Derrotas");

            // Chamada da função de cálculo
            const resultado = calcularNivelRankeada(vitorias, derrotas);

            // Exibição do resultado
            exibirResultado(resultado.saldo, resultado.nivel);
        } catch (erro) {
            console.log(`Erro: ${erro.message}`);
        }

        const resposta = promptSync("\nDeseja consultar outro jogador? (s/n): ").toLowerCase();
        continuar = resposta === "s" || resposta === "sim";
        console.log("");
    }

    console.log("Programa finalizado.");
}

// Testes automáticos com os exemplos do desafio
function executarTestes() {
    console.log("=== Testes Automáticos ===\n");

    // Array de casos de teste: [vitórias, derrotas, saldoEsperado, nivelEsperado]
    const testes = [
        [25, 5, 20, "Prata"],
        [95, 10, 85, "Lendário"],
        [8, 2, 6, "Ferro"],
        [10, 0, 10, "Ferro"],
        [11, 0, 11, "Bronze"],
        [20, 5, 15, "Bronze"],
        [21, 0, 21, "Prata"],
        [50, 10, 40, "Prata"],
        [51, 0, 51, "Ouro"],
        [80, 5, 75, "Ouro"],
        [81, 0, 81, "Diamante"],
        [90, 5, 85, "Diamante"],
        [91, 0, 91, "Lendário"],
        [100, 5, 95, "Lendário"],
        [101, 0, 101, "Imortal"],
        [150, 20, 130, "Imortal"],
    ];

    // Laço de repetição (for) para executar todos os testes
    let todosPassaram = true;
    for (let i = 0; i < testes.length; i++) {
        const [vitorias, derrotas, saldoEsperado, nivelEsperado] = testes[i];
        const resultado = calcularNivelRankeada(vitorias, derrotas);
        const passou = resultado.saldo === saldoEsperado && resultado.nivel === nivelEsperado;

        if (passou) {
            console.log(`✓ Teste ${i + 1}: ${vitorias}V/${derrotas}D → Saldo: ${resultado.saldo}, Nível: ${resultado.nivel}`);
        } else {
            console.log(`✗ Teste ${i + 1}: ${vitorias}V/${derrotas}D → Esperado: Saldo ${saldoEsperado}, ${nivelEsperado} | Obtido: Saldo ${resultado.saldo}, ${resultado.nivel}`);
            todosPassaram = false;
        }
    }

    console.log(`\n${todosPassaram ? "✓ Todos os testes passaram!" : "✗ Alguns testes falharam."}`);
}

// Exporta funções para reutilização como módulo (bonus)
module.exports = {
    calcularNivelRankeada,
    exibirResultado,
    validarEntrada,
    executarTestes,
    executarModoInterativo
};

// Execução principal: roda testes se arquivo executado diretamente
if (require.main === module) {
    // Verifica se foi passado argumento para modo interativo
    const args = process.argv.slice(2);
    if (args.includes("--interativo") || args.includes("-i")) {
        executarModoInterativo();
    } else {
        executarTestes();
    }
}