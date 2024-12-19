const {jogadores} = require('../bancosDeDados')

// essa e forma do professor 
let jogada = 0
console.log(jogada)
const regra = (req,res)=>{
const nomeJogador = jogadores[jogada] // jogaores[jogada] ja foi acrecentado 0

jogada++ // jogada muda de valor vai para 1 , mas pq ja passou do nomejogador so vai ser emprementado na proxima req 
console.log(jogada)
if(jogada >= jogadores.length){
    jogada = 0
}

return res.send(`e a vez de ${nomeJogador}`)






// essa foi a forma que eu fiz ficou muito grande mas gostei 
//if(jogada === 1){
//    const nomeDoJogador1 = jogadores.find((jogador)=>{
//        return jogador === jogadores[0]
//        
//    })
//    return res.send(`E a vez de ${nomeDoJogador1}`)
//
//} 
//if(jogada === 2){
//    const nomeDoJogador2 = jogadores.find((jogador)=>{
//        return jogador === jogadores[1]
//    })
//    return res.send(`E a vez de ${nomeDoJogador2}`)
//}
//if(jogada === 3){
//    const nomeDoJogador3 = jogadores.find((jogador)=>{
//       return jogador ===jogadores[2]
//    })
//    return res.send(`E a vez de ${nomeDoJogador3}`)
//}
//if(jogada === 4){
//    const nomeDoJogador4 = jogadores.find((jogador)=>{
//       return jogador === jogadores[3]
//    })
//    return res.send(`E a vez de ${nomeDoJogador4}`)
//}
//if(jogada === 5){
//    const nomeDoJogador5 = jogadores.find((jogador)=>{
//       return jogador === jogadores[4]
//    })
//    return res.send(`E a vez de ${nomeDoJogador5}`)
//}
//if(jogada === 6){
//    const nomeDoJogador6 = jogadores.find((jogador)=>{
//       return jogador === jogadores[5]
//    })
//    
//    if (!nomeDoJogador6){
//         return res.send("posição vazia")
//    }else{
//        return res.send(`E a vez de ${nomeDoJogador6}`)
//    }
//
//}
//if(jogadores.length === 0){
//    return res,send(`não tem mas jogadores`)
//}

//if(jogada > 6){
//    jogada = 0
//    return res.send(`fim da rodada ! vamos jogar mas uma vez`)
//}

}
const remover = (req,res)=>{
const {indice} = req.query

if(indice >= jogadores.length){
    return res.send(`essa posição esta vazia`)
}

jogadores.splice(Number(indice),1,)

return res.send(jogadores)

// esse foi a forma que eu consegui fazer ficou grande mas resolvel

//jogadores.splice(Number(indice),1,)

//if(jogadores.length === 0){
//    return res.send(`não tem mas jogadores`)
//}

//   for (let x = 0;x <jogadores.length;x++){
//    let resposta = ""
//        if(jogadores[indice]){
//            resposta = `removendo jogador`
//            return res.send(`${jogadores}
//                ${resposta}
//            `)
//        }else if(!jogadores[indice]){
//            resposta = `não tem jogador para remover nessa posição`
//            return res.send(`${resposta}`)
//        }
//   }
}

const adicionar = (req,res)=>{
const nome = req.query.nome
const indice = Number(req.query.indice)

const nomeformatado = `${nome[0].toUpperCase()} ${nome.slice(1).toLowerCase()}`

if(isNaN(indice)){
    jogadores.push(nome)
    return res.send(jogadores)
}

if(indice >= jogadores.length){
    return res.send('posição exedida')
}

jogadores.splice(indice,0,nome)
return res.send(jogadores)

}

// essa foi a forma que eu fiz e ficou legal 
    //const {nome,indice} = req.query

//if(jogadores.length < 5){
//if(nome && !isNaN(Number(indice))){
//    jogadores.splice(indice,0,nome)
//    const primeiraLetra = nome.slice(0,1).toUpperCase()
//    const restanteLetras = nome.slice(1).toLowerCase()
    
//    const nomeResolucao = primeiraLetra + restanteLetras
//    return res.send(`o jogador ${nomeResolucao} foi adicionado no grupo ${jogadores} no indice ${indice}`)
//}

//if(nome){
//    jogadores.push(nome)
//    return res.send(`o jogador ${nome} foi adicionado no grupo ${jogadores} `)
//}
//}else{
//    return res.send('limite de jogadores exedido')
//}
//return res.send('o indice não e numero')

//}

module.exports = {
    regra,
   remover,
   adicionar
}