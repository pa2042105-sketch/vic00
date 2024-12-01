const numeros = [5,7,1,3,4,2,6,8,9]

const organização = (numero)=>{
    const resultado = numero.sort((a,b)=>{
        return b - a 
    })
    console.log(resultado)
}
organização(numeros)

// organizando de forma crecente  