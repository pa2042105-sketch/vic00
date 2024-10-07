// o que o exec pede = declari uma arrays com numeros qualsquer
//depois faça um programa que copare os 2 numeros dessa arrays
// a ideia e calcular ex : 8 - 11= -3 , 8 - 4 = 4 , 8-1 = 7 , depois 11-8= 3 11- 4 = 7 , 11 - 1 = 10  depois vim fazendo o alcontralho  
// tenho que copara tanto na ida quanto na volta1
// qual quer duvida olhe no debug 
const numeros = [8,11,4,1]

let maiorDif = -Number.MAX_VALUE;
for(let x of numeros){
    for(let y of numeros){
        const difAtual = x -y ;
        if(difAtual > maiorDif){
            maiorDif = difAtual
        }
    }
}
console.log(maiorDif);