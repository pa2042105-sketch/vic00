
const notas = [100,100,100,20,50,30,14,100,100,100 ]

let menor = notas[0]
for ( let nota of notas){
    if(nota < menor ){
        menor = nota
    }
}
 
let maior = notas[0]
for (let nota of notas){
    if (nota > maior){
        maior = nota
    }
}

let quantidade = 0;
let soma =0;
for (let nota of notas){
soma = soma + nota
quantidade++

}
console.log(quantidade)


let somando = menor + maior
let resultado = soma - somando
console.log(resultado)

let notaAritmetrica = resultado / quantidade - 2
let conjunto = notas[0]
 console.log(notaAritmetrica)
