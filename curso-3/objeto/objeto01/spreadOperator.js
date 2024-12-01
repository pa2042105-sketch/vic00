// o spread operator ele junta dois ou mas objetos ! em vez de escrever todo os dois ou mas objeto o spread operator faz esse papel !
// spread operator = ...

const pessoa = {
    nome: "vitor",
    idade:25,
    altura:1.80
}

const compra ={
    item1:"pão",
    quantidade:1,
    valor:200
}
// agora vou juntar os dois objeto em um objeto so com o spread operator

const junção = {
    ...pessoa,
    ...compra
}

console.log(junção)