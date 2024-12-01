const numeros = [1,2,3,4,5,6,7,8,9]

const separação = (numero)=>{
    const resultado = numero.filter((pares)=>{
        return pares % 2 === 0 
    })
    console.log(resultado)
}
separação(numeros)