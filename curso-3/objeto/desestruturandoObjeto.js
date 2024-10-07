const objeto ={
    martelo:1,
    facao : 1,
    alicate:2


}


// desestruturando

// const martelo = objeto.martelo //desestruturando

//const facao = objeto.facao 
//outra forma de desetruturar objeto pois ar muitos objetos muitos grandes 

//const {martelo,facao } = objeto // posso colocar quantos item for dentro de {} 

const {martelo, facao, ...outros } = objeto // ... outros ele acrecenta todos os outros que não vou incluso dentro do{}

console.log(martelo,facao)
console.log(outros)