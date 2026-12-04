const a1 = [10, 20, 30, 40, 50, 60, 70, 80, 90];

//Iteração for of
for (let valor of a1) {
  console.log(valor);
}

//iteração forEach
 a1.forEach(function (valor, indice, array) {
  console.log(valor, indice, array);
}); 

//Reproduzindo o Reduce
let total = 0;
a1.forEach(valor => (total+=valor));
console.log(total);

