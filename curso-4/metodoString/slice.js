// ele fatia uma parte do string string 

let texto = `A manha esta sobre nos`
 let str1 = texto.slice(3,10)
 let str2 = texto.slice(2,-2) 
let  str3 = texto.slice(13)
let str4 = texto.slice(22)


console.log(str1) //retorna "anha es"
console.log(str2)// retorna "maha esta sobre n"
console.log(str3)// retorna "sobre nos"
console.log(str4)// retorna "empty string" nada pq e o ultima letra


const estado = "sao paulo-SP"
const ultimoDigito = estado.length- 2
console.log(estado.slice(ultimoDigito))