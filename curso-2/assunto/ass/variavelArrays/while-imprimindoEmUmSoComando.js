//const nome = [`viror`, `lucas`, `vinicios`, `josue`, `pablo`]

//console.log(nomeDeAluno[0]); // essa seria forma normal de imprimir cada um dos elementos dentro da arrays tendo quer imprimir uma por uma;

//let indice = 0; // primeiro criar uma varavel com o valor inicial que e 0
//while(indice < 5) { // usar esse termo junto com a variavel indici e dizendo que quando for menor que 5 o codigo pode rodar 
  //   console.log(nome[indice]); // aqui ele vai imprimir o que ta dentro do nomeDeAluno
    // indice++ ; // aqui ele vai acrecentar 1 dentro de indici e quando chegar a 5 o codigo proibe a imprimição
                  // sendo assim aqui e uma ferramenta para imprimir elemento por elemento que esta dentro da variavel arrays 
                  // para não precisar roda codigo por codigo 
//essa forma acima e a primeira forma que o professor enssinou

// essa abaixo e a segunda forma que o professol ensinou , mais simplificada 

const nome = [`vitor`, `lucas`, `jean`, `junior`, `josue`];

//for (let i = 0;i <5 ; i++){
for (let i = 0 ; nome.length ; i++){  
console.log(nome[i]);
}
// se eu trocar o (i<5) por o nome da variavel (nome) ele vai pecorrer a variavel por completa e eu vou ´poder modivicar a variavel sem interferir no cod;