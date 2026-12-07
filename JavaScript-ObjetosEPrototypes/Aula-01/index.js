/* //Literal de uma string: '' "" ``
//Literal de um array []
//Literal de um objeto:
const pessoa = {
    nome: 'Genesys',
    sobrenome: 'Ferreira'
};

console.log('---Chamada da chave do objeto por ponto---');
console.log(pessoa.nome);
console.log(pessoa.sobrenome);

console.log('---Chamada da chave do objeto por Colchetes---');
console.log(pessoa['nome']);
console.log(pessoa['sobrenome']);

console.log('---Chamada da chave do objeto por Colchetes utilizando variável---');
const chave1 = 'nome';
const chave2 = 'sobrenome';

console.log(pessoa[chave1]);
console.log(pessoa[chave2]); 

//Também podemos utilizar um construtor para os objetos:
const pessoa2 = new Object();
pessoa2.nome = 'Wadson';
pessoa2.sobrenome = 'Rocha';
pessoa2.idade = 31;

pessoa2.falarNome = function() {
    return (`${this.nome} está falando seu nome`)
};
pessoa2.getDataNascimento = function() {
    const dataAtual = new Date();
    const dataNascimento = dataAtual.getFullYear() - this.idade;
    return (`Nasceu em ${dataNascimento}.`);
}


console.log('---Objeto com construtor---');
console.log(pessoa2.nome);
console.log(pessoa2.sobrenome);
console.log(pessoa2.idade);

console.log('---Objeto e suas funções---');
console.log(pessoa2);
console.log(pessoa2.falarNome());
console.log(pessoa2.getDataNascimento());

console.log('---Utilizando o for in para acessar as chaves---');
for (let chave in pessoa2){
    console.log(chave);
}

console.log('---Utilizando o for in com notação dos colchetes para acessar valores---');
for (let chave in pessoa2){
    console.log(pessoa2[chave]);
}

console.log('---Deletando uma chave de um objeto---');
delete pessoa2.nome;
console.log(pessoa2);
 */

//Factory functions e Constructor functions
//Factory functions:
function criaPessoa(nome, sobrenome, idade) {
    return {
        nome,
        sobrenome,
        idade,
        get pessoaCriada(){
            return `${this.nome} ${this.sobrenome} ${this.idade} `
        }
    };
}

const p1 = criaPessoa('Genesys', 'Ferreira', 31);
console.log('---Objeto factory funciton---');
console.log(p1);
console.log(p1.pessoaCriada);

//Constructor functions:
function Pessoa(nome, sobrenome, idade){
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.idade = idade;
}

const p2 = new Pessoa('Wadson', 'Rocha', 31);
p2.pessoaCriada = function(){
            return `${this.nome} ${this.sobrenome} ${this.idade} `
        }
console.log('---Objeto Constructor function---');

//Dessa forma quando damos console.log podemos ver também o construtor do objeto
console.log(p2);
console.log(p2.pessoaCriada());

