const numeros = [25,35,41,97,35,10]
let posição = -1


for ( let i = 0 ; i <numeros.length; i++  ){
    let numero = numeros[i] 
    if(numero === 10){
        posição = i
    }
   
}
console.log(posição)