// essa função trasnforma um string em um arrays a cada espaço da string e somado um item da array ex : "joão vitor lima" joao array 1 vitor array 2 lima array3

const nomeCompreto = "joão vitor lima"

const array = nomeCompreto.split(" ")

const nomeDoMeio = array[1]
console.log(nomeDoMeio)