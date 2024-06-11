{const numeros = [2,3,4,6]
let soma = 0;

for (let x = 0 ; x < numeros.length; x++ ){
    soma = soma +numeros[x];
}
console.log(soma);//somando o que ta dentro da variavel;
}

const numeros = [2,3,4,6]
let soma = 0;

for (x of numeros) { // aqui resume x  e numero 
soma = soma + x; // nesse não precisa colocar o nome do arrays 
}
console.log(soma)