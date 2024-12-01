const numero = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]

let resolução = numero.splice(6,2,1,2,4)
console.log(numero)

// o splice fuciona da senguinte forma dentro de (o primeiro argumento 6, segundo argumento 2,terceiro argumento 1)
//primeiro argumento e de qual indice eu vou começar a contar caso o primeiro argumento for negativo -6 ele sera contado do final para o incil  
// segundo argumento ele informa quantos item vou retirar apartir do valor do primeiro argumento
// apartir do terceiro argumento a frente e o que eu vou colocar nesse espaço em que eu criei retirando os item 
// caso eu não tenha retirado nem um argumento tenho que usar o numero 0 como argumento nesse caso ele so vai acrcentar os item que eu acrecentei no argumento 3 a frente

