// Quano for string , number , boleano , simbolos guardado dentro de uma variavel e "valores" significa que e tipos primitivo

// quando for um objeto ou array guardado dentro de uma variavel ela vira refencia isso e um "objeto "n verdade quase to e um objeto dentro de node.js exeto tipos pimitivos  "

//ex

let valor1 = 5
let valor2 = valor1
valor1 = 10
console.log("valor1",valor1)
console.log("valor2",valor2)

// valor1 modifica valor2 continua o valor 1 antigo !
// isso acontece pq e do tipo primitivo as informaçoes e guardado em duas memorias diferente 

let objeto1 = [10,20] // dentro de uma array dessa forma [fuciona por traz dos bastidores objeto1[0:10 , 1:20]]
let objeto2 = objeto1
objeto1[0] = 0 // quando eu modifico um automaticamente modifico o outro pq so existe so um contexto 
objeto2[0] = 22 // quando modifica um altomaticamente modifica o outro 
console.log("objeto1",objeto1)
console.log("objeto2",objeto2)

// objeto 1 e um objeto que guarda 10 no indice 0 objeto2 e um "link" ou " uma passagem " que leva ater o objeto1 tornando um so levando a um so lugar objeto1
// esse objeto e guardado em uma so memoria por isso que quando for modificado 1 automaticamente vai ser modificado o outro 

// valores 

