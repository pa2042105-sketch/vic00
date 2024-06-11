const numeros = [3,4,7,8,1,6,5,10]// criando variavel arrays
let numerosPares = 0; 

for (let numero of numeros ){//peccorrendo a arrays
    if (numero % 2 === 0)    // essa expreção serve para informa o resto de uma divião / pois toda divisão dividido por dou for igual a 0 que diser que ele e numero par
numerosPares += numero;   // igualando variavel numerosPares a numeros  
}

console.log(numerosPares);   // imprimindo menssagem