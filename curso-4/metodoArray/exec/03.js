const nome = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]


//let quantidade = 0;
// quantidade = nome.length
//let posentagemDoFim = Math.round((quantidade) - (quantidade / 100 * 10)) //9
//let posentagemDoInicio =  Math.round((quantidade / 100 * 10)) 


//let resultadoFinal = nome.slice(posentagemDoInicio,posentagemDoFim)
//console.log(resultadoFinal)

// esse assima foi como eu fiz
// esse abaixo e como o profssor fez


//Math.ceil ele arredonda um numero quebrado ! no caso mhat.ceil arredonda para cima 
//Math.floor ele arrendonda para baixo um numero quebrado ! 
//Math.round le realmente arredonda para o mas proximo se for para sima vai ser para sima se for para baixo ele arredonda para baixo

function filtrando80(dados){
    const startIndex = Math.round(dados.length * 10/100)
    const endIndex = Math.round(dados.length * 90/100)
    console.log(dados.slice(startIndex,endIndex))
}

filtrando80(nome)