const rl = require("readline").createInterface({input: process.stdin, output: process.stdout});

rl.question("Número de 3 dígitos: ", n=>{
  if(n.length===3 && !isNaN(n)) console.log(`Número: ${n}\nInvertido: ${n.split('').reverse().join('')}`);
  else console.log("Erro: digite exatamente 3 dígitos.");
  rl.close();
});