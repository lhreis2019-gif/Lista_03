// Importa o módulo readline para ler entrada do usuário
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Pergunta ao usuário o custo de fábrica
rl.question('Digite o custo de fábrica do carro: R$ ', (input) => {
  // Converte a entrada para número
  const custoFabrica = parseFloat(input);

  if (isNaN(custoFabrica) || custoFabrica < 0) {
    console.log('Por favor, digite um valor válido.');
  } else {
    // Calcula o custo do distribuidor (12% do custo de fábrica)
    const percentualDistribuidor = 0.12;
    const custoDistribuidor = custoFabrica * percentualDistribuidor;

    // Calcula os impostos (30% do custo de fábrica)
    const percentualImpostos = 0.30;
    const impostos = custoFabrica * percentualImpostos;

    // Calcula o custo ao consumidor
    const custoConsumidor = custoFabrica + custoDistribuidor + impostos;

    console.log(`O custo ao consumidor é: R$ ${custoConsumidor.toFixed(2)}`);
  }

  rl.close();
});