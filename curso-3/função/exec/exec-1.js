function descubrindo(pessoa){
    if(pessoa<18){
     return "essa pessoa e jovem" // eu fiz dessa maneira e fucionou console.log(`essa pessoa e um jovem`)
    
    }else if(pessoa <65){
        return "essa pessoa e adulta"   // eu fizdessa maneira e fucionor console.log(`essa pessoa e adulta`)
    }else{
       return "essa pessoa e idosa" // eu fiz dessa maneira e fucionor console.log("essa pessoa e idosa")
    }
}

//const retornando = descubrindo(11)
//console.log(retornando) fuciona dessa maneira 
 
console.log(descubrindo(11)) // e dessa maneira tb!

const pessoa = {
    nome:"vitor",
    idade:17
}

console.log(descubrindo(pessoa.idade))
