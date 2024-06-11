const jogador1 = 4;
const jogador2 = 4;

// jogo do impa e par 
const resultado = jogador1 + jogador2 // soma dos dois numeros para da um resuldado par ou impar 
if (resultado % 2 === 0){ // se a sobra da soma for 0 sera umnumero par 
    console.log("o numero par vencedor");
}else{
    console.log("numero impar vencedor"); // se não sera um numero impar 
}