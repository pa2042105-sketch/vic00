// join = ele junta um array e forma em string o que for colocado dentro como argumento ele coloca no meio ex:

const array = ["uma" , "outra"]
let resultado = array.join() // quando não coloca as "" como argumento ele cloca , entre cada um das propiendade
console.log(resultado)
resultado = array.join("") // quando coloca "" ele junta ca uma das propiedades sem a ,
console.log(resultado)
resultado = array.join(" ou ") // quando coloca um argumento dentro das " " em cada membro de cada uma propiedade ele acrecenta o argumento
console.log(resultado)