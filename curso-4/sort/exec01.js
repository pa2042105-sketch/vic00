const usuario = [
    {
        id:5,
        nome: "vitor",
        idade:20
    },
    {
        id:20,
        nome: "airan",
        idade:20
    },
    {
        id:22,
        nome: "rodrigo",
        idade:20
    },
    {
        id:40,
        nome: "daniel",
        idade:20
    },
    {
        id:4,
        nome: "lucas",
        idade:20
    }
]

const organizando = ( usuario) =>{
    const resultado = usuario.sort((a,b)=>{
        return a.id - b.id
    }) 
    console.log(resultado)
}

organizando(usuario)

const organizando1 = ( usuario ) =>{

    const resultado = usuario.sort((a,b)=>{
        return b.id - a.id
    })
    console.log(resultado)
}

organizando1(usuario)