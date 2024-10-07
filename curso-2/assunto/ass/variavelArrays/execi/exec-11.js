const numeros = [5,7,13,17,26,34,118,245] // variavel arrays


let numerosSelecionados = [] // nova variavel para os numeros selecionados

for (let numero of numeros){  // pecorrendo a variavel 
    if ((numero >= 10 && numero <= 20) || (numero > 100) ){ // selecionando os numeros 

        numerosSelecionados.push(numero); //puchando os numeros selecionado para a nova variavel arrays
    }
}
console.log(numerosSelecionados);// imprimindo os numeros selecionados