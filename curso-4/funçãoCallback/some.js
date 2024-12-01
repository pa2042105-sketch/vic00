// some() le devolve se 1 da requisição foi atigida 

//ex

const numeros = [ 1,2,3,4,5,6,7]

const teste = (numero)=>{
   // const minhaFunçãoCalback(((boleano) => {
  //  return boleano === 7
//})
   
// let boleano1 = numero.some(minha FunçãoCalback)
    let boleano1 = numero.some((boleano) => {
    return boleano === 7
   }
)
    if(boleano1){
        console.log(`numero encontrado`)
    }else{
        console.log(`numero não encontrado`)
    }
}

teste(numeros)