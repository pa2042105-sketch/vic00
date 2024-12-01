//Exemplo do problema proposto: transformar um texto em maiúsculas, pegando apenas as iniciais de cada palavra.
//Quebrar o problema em problemas menores.
//Identificar os nomes no texto usando o método split().
//Utilizar um loop (for) para percorrer cada nome.
//Utilizar o método slice() para pegar a primeira letra de cada nome.
//Utilizar o método toUpperCase() para transformar a primeira letra em maiúscula.
//Concatenar a primeira letra maiúscula com o restante do nome.
//Armazenar o nome formatado em uma variável.
//Adicionar um espaço no final de cada nome.
//Imprimir o resultado final no console.

const nome = "joao vitor lima"
let nomes = nome.split(" ")

let nomeFormatado = ""
for (let x of nomes){

let primeira = x.slice(0,1)
let restante = x.slice(1)


nomeFormatado +=   primeira.toUpperCase() + restante + " "
}

console.log(nomeFormatado.trim())