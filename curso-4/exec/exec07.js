const endereço = [
    {
        cep:111222,
        rua:"rua abençoada "
    },
    {
        cep:111333,
        rua:"rua de deus"
    },
    {
        cep:222444,
        rua:"rua gloria"
    }, 
    {
        cep:111444,
        rua:"rua estrela"
    }
]

const encontrando = (endereço,cep)=>{
    const resultado1 = resultado = endereço.find((rua)=>{
        return rua.cep === cep

    })
let rua1 = resultado1.rua
console.log(rua1)
}
encontrando(endereço,222444)