const numeros = [1,2,3,4,5,6,82]

const escolhendo = ( numeros)=>{
    let resultado = numeros.reduce((acumulador,itmArray)=>{
       // let acumulando = acumulador

        //if(itmArray > acumulador){
         //   acumulando = itmArray
        //}
return Math.max(itmArray,acumulador)    
    }) 
    console.log(resultado)
}
escolhendo(numeros)