// v= venceu  3  ponto e empate 1 ponto d perdeu 0 ponto

const partida = ["V","E","V","E"]

let pontos = 0;


for (let x of partida){
    if( x === "V"){
        pontos +=3
    }else if(x === "E"){
      pontos +=1
    }
}

    console.log(pontos)