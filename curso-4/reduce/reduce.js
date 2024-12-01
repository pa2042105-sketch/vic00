// o reduce serve para soma o que esta dentro de uma array 
// tem 2 printe que explica como ele fuciona no computador

// ele leva 4 argumento :
// 1 argumento acumulador // se caso eu não indntifique o acumulador ele ira ter o valor do primeiro item da array
// 2 argumento elementoAtual // se caso o acumulador não exibr o valor ele vai tomar a primeira posição do array e o emelnto atual vai tomar posição 2 elemento da arrays ca ja exista um valor para acumulador o elementoAtual ira tomar a posição 1 da array
// 3 argumento indice // indica o indice do elemnto da array
// 4 argumento o arrays que sera contado como um so array com todos os itens que estaram dentro 

// a soma sera realisada entre o acomulador e o elemento guardando o valor dentro do acumulador e repetindo o prosseço para a o segundo elemento do proximo indice sendo que o acumulador tera o valor da soma do acumulador + elemento do primeiro indice!

// sera apricado da seguint forma 

const numeros = [1,2,3,4]

const somando = numeros.reduce((acumulador, elementoAtual,indice,array)=>{
  return acumulador + elementoAtual
}, 10 // se quiser acrecenta um valor dentro do acumulador tem que cer nessa posição )
) 

console.log(somando)

