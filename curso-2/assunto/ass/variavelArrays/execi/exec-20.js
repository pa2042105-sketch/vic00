const numeros = let[8,11,4,1] // fazendo uma conta entre o maior numero e o menor numero


let maiorDif = -Number.MAX_VALUE 
for(let x of numeros ){
    for (let y of numeros){
        let difAtual = x - y
        if(difAtual > maiorDif){
            maiorDif = difAtual
        }
    }
}

console.log(maiorDif)