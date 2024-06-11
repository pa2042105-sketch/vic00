const original = [1,4,12,21,53,88,112] // levando os numeros par para a arrays nova 

// pecorrer o arrays analisando cada item
// verificando se o numero e par
// inserir no novo arrays
// olhar o novo numero e repetir
// final imprimir na tela

let arraysNova = []; // arrays nova 
for (let numeros of original){// pecorrendo uma arrays
    const restoDaDivisão = numeros % 2;  //esse
    if (restoDaDivisão === 0){// e esse informando que a sobra de uma divisão e igual a 0 e que ele e par
        arraysNova.push(numeros); // puchando para a ultima posição da nova variavel os numeros pares
    }
} 
console.log(arraysNova) // imprimindo na tela os numeros da nova arrays