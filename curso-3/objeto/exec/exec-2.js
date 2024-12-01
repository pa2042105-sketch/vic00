// colocando mas chves dentro de uma chave da propiedade

// 2 forma de fazer 

//primeira
{
const pessoa =  {
        nome:"lucas",
        idade: 7,
        carro:{
            marca:"toyota",
            ano: 2020,

        }
    }


// podendo imprimir toda a propiedade ou a chave carro ou a chave da chave carro !

console.log(pessoa)
console.log(pessoa.carro)
console.log(pessoa.carro.marca)
}
// segunda 


const carro = {
    marca:"toyota",
    ano: 2020,
}


const pessoa = {
        nome:"lucas",
        idade: 7,
        carro: carro //ou so carro 
    }


console.log(pessoa)
console.log(pessoa.carro)
console.log(pessoa.carro.marca)


