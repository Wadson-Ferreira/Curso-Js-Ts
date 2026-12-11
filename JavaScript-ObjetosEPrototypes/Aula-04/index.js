/* const produto = {nome: 'Caneca', preco: 20};
const outraCoisa = produto;

produto.nome = 'Jarra';
console.log(outraCoisa);//Saída: { nome: 'Jarra', preco: 20 } 

const produto = {nome: 'Caneca', preco: 20};
const outraCoisa = {...produto};

produto.nome = 'Jarra';
console.log(outraCoisa);
console.log('-----====-----');
console.log(produto);

{ nome: 'Caneca', preco: 20 }
-----====-----
{ nome: 'Jarra', preco: 20 }

const produto = {nome: 'Caneca', preco: 20};
const outraCoisa = {
...produto,
material: 'ceramica'
};

produto.nome = 'Jarra';
console.log(outraCoisa);
console.log('-----====-----');
console.log(produto);

{ nome: 'Caneca', preco: 20, material: 'ceramica' }
-----====-----
{ nome: 'Jarra', preco: 20 }

const produto = {nome: 'Caneca', preco: 20};
const outroProduto = Object.assign({}, produto);

produto.nome = 'Jarra';
console.log(outroProduto);
console.log('-----====-----');
console.log(produto);

{ nome: 'Caneca', preco: 20 }
-----====-----
{ nome: 'Jarra', preco: 20 }

const produto = {nome: 'Caneca', preco: 20};
const outroProduto = Object.assign({}, produto, {material: 'porcelana'});

produto.nome = 'Jarra';
console.log(outroProduto);
console.log('-----====-----');
console.log(produto);

{ nome: 'Caneca', preco: 20, material: 'porcelana' }
-----====-----
{ nome: 'Jarra', preco: 20 }

const produto = {nome: 'Caneca', preco: 20, material: 'Porcelana'};
console.log(Object.keys(produto));
//[ 'nome', 'preco', 'material' ]


const produto = {nome: 'Caneca', preco: 20, material: 'Porcelana'};
Object.freeze(produto)
produto.nome='Jarra';
console.log(produto);
//{ nome: 'Caneca', preco: 20, material: 'Porcelana' }

const produto = {nome: 'Caneca', preco: 20, material: 'Porcelana'};

console.log(Object.getOwnPropertyDescriptor(produto, 'nome'));
console.log(Object.getOwnPropertyDescriptors(produto));
*/

const produto = {nome: 'Caneca', preco: 20, material: 'Porcelana'};
console.log(Object.entries(produto));
console.log('---===---');

for(let entry of Object.entries(produto)) {
    console.log(entry);
}

