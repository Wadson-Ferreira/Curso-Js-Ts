//Dobre os números]
/* const valoresDoMap = numeros.map(function(valor, indice, array) {
    console.log(valor, indice, array);
}); 
 const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];

const numerosDobrados = numeros.map(valor => valor * 2);
console.log(numerosDobrados);
*/

//Para cada elemento:
//Retorne apenas uma string com nome da pessoa
//Remova apenas a chave "nome" do objeto
//Adicione uma chave id em cada objeto
const pessoas = [
    {nome: 'Luiz', idade: 62},
    {nome: 'Maria', idade: 23},
    {nome: 'Eduardo', idade: 55},
    {nome: 'Letícia', idade: 19},
    {nome: 'Rosana', idade: 32},
    {nome: 'Wallace', idade: 47}
];

const nomePessoas = pessoas.map(obj => obj.nome);
console.log(nomePessoas);
console.log('-------------=------------');


const pessoasIdade = pessoas.map(obj => ({chaveDoNovoObjeto  : obj.idade}));
console.log(pessoasIdade);
console.log('-------------=------------');

const pessoasComIDNovoObjeto = pessoas.map(function obj(obj, indice) {
    const newObj = {...obj};
    newObj.id =indice+1;
    return newObj;
})

console.log(pessoasComIDNovoObjeto);
console.log(pessoas);
console.log('-------------=------------');

const pessoasComID = pessoas.map(function obj(obj, indice) {
    obj.idObjOriginal =indice+1;
    return obj;
})
console.log(pessoasComID);
console.log(pessoas);



