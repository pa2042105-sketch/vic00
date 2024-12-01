// find ele pecorre a array ele achando o que foi pedido ele devolve o mesmo se caso não encontra ele devolve andefain
// ele e muito ultio para achar um elemento 

const numeros = [1,2,3,4,5,6,7,8,9]

const achandoNumero = (numero) => {
    let resultado = numero.find((pecorrendo) =>{
       return pecorrendo === 7
     }
    )
      
     console.log(resultado)
    
}

achandoNumero(numeros)