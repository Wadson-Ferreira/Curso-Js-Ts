//Retorne a soma do dobro de todos os pares
// -> Filtrar Pares
// -> Dobrar Valores
// -> Reduzir (Somar tudo)

/* //Código antes da explicação:
const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];

const numPares = numeros.filter(valor => valor % 2 === 0);
console.log(`Números pares do Array: ${numPares}`);

const paresDobrados = numPares.map(valor => valor*2);
console.log(`Números pares dobrados: ${paresDobrados}`);

const somaDosPares = paresDobrados.reduce((acumulador, valor) => acumulador + valor, 0);
console.log(`Soma dos números: ${somaDosPares}`); */

//Código da video aula:
const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];
//Forma extensa
/* const resultado = numeros.filter(function(valor){
    return valor % 2 === 0;
}).map(function(valor) {
    return valor *2;
}).reduce(function(acumulador, valor) {
    return acumulador + valor;
}, 0);
 */

//Arrow function:
const resultado = numeros
.filter(valor => valor % 2=== 0)
.map(valor => valor*2)
.reduce((acumulador, valor) => acumulador + valor, 0);

console.log(resultado);
