//Some todos os números
//Retorne um array com os pares (Filter)
//retorne um array com o dobro dos valores (Map)

const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];
 const somaDosNumeros = numeros.reduce(function (acumulador, valor) {
  acumulador += valor;
  return acumulador;
});
console.log(`Soma total dos valores do array: ${somaDosNumeros}`); 

const retornaOsPares = numeros.reduce(function(acumulador, valor){
    if (valor % 2 === 0) acumulador.push(valor);
    return acumulador;
},[]);
console.log(`Valores pares do array: ${retornaOsPares}`);

const retornaValoresDobrados = numeros.reduce(function(acumulador, valor) {
    acumulador.push(valor*2);
    return acumulador;
}, []);
console.log(`Array com os valores dobrados: ${retornaValoresDobrados}`);

//Retorne a pessoa mais velha
const pessoas = [
    {nome: 'Luiz', idade: 62},
    {nome: 'Maria', idade: 23},
    {nome: 'Eduardo', idade: 55},
    {nome: 'Letícia', idade: 19},
    {nome: 'Rosana', idade: 32},
    {nome: 'Wallace', idade: 47}
];

const pessoaMaisVelha = pessoas.reduce(function(acumaldor, valor) {
    if (acumaldor.idade > valor.idade) return acumaldor;
    return valor;
});

console.log('Essa é a pessoa mais velha do Array:', pessoaMaisVelha);
