const numeros = [1,2,3,4,5,6,7,8,9,10]
let soma = 0;

for (let numero of numeros){
     let resto = numero % 2
    if (resto === 0){
      soma = soma + numero

    }
}

console.log(soma)