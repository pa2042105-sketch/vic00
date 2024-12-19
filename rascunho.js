const jogadores = [
    "vitor",
    "maria",
    "juninho",
    "jose",
    "airam",
    "ana"
]
const indice = 2

jogadores.splice(Number(indice),1,)
  

   for (let x = 0;x <jogadores.length;x++){
    let resposta = ""
    if(x === indice){
        if(jogadores[x]){
            resposta = `removendo jogador`
            console.log(jogadores)
                console.log(resposta)
        }else{
            resposta = `não tem jogador para remover!`
            console.log(jogadores)
                console.log(resposta)
        }
       
    }
}