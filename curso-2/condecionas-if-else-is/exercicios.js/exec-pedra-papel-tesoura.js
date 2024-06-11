const jogador1 = "pedra"
const jogador2 = "papel" 

if (jogador1 === jogador2){
    console.log("empate");


}else if (jogador1 === "pedra"){
     if (jogador2 === "tesoura"){ // se pedra nao ganha e pq if jogador2 e papel ai papel ganha  
         console.log("pedra ganha");
}else{console.log("papel ganhou"); // papel ganha para pedra

}


}else if (jogador1 === "tesoura"){
    if (jogador2 === "pedra"){
        console.log("pedra ganha");
}else{ console.log("tesoura ganha"); // se predra não ganha e pq jogador 2 é papel, e papel perde para tesoura!  no caso tesoura ganha . 

}

}else{ // jogada 3 se jogador 1 nao e pedra nem tisoura ele e papel e papel ganha para pedra 
     if (jogador2 === "pedra"){ 
        console.log("papel ganha");
}else { 
    console.log("tesoura ganhou"); //se não papel perde para tesoura (dica: raciocíne!) 
 // se papel ganha da pedra se nao tesou ganha do papel (raciocínio) 
}
}