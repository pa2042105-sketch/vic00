const prograamador =[
    {
        nome:"vitor",
        idade: 21,
        profição:"programador"
    },
    {
        nome:"lucas",
        idade: 20,
        profição:"jornalista"
    },
    {
        nome:"eduardo",
        idade: 30,
        profição:"programador"
    },
    {
        nome:"jean",
        idade: 20,
        profição:"jornalista"
    }
]

const filtando = (programador,profição1) =>{
    const resultado = programador.filter((item)=>{
   return item.idade > 20 && item.profição === profição1
    
})
    console.log(resultado)

}

filtando(prograamador,"programador")