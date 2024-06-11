

let naoEncontrou = false

For(let palavra of palavras ){
if(primeiraPalavra === palavra[0] && segundaLetra === palavra[1]){
    naoEncontrou = true
    console.log(palavras)
   }
}
if(naoEncontrou === false){
console.log("não encontrou")
}