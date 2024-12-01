const participantes = [
    {
        nome:"Vitor",
        idade:25,
        habilitado:true
    },
    {
        nome:"airam",
        idade:25,
        habilitado:true
    },
    {
        nome:"diego",
        idade:25,
        habilitado:true
    },
    {
        nome:"juninho",
        idade:25,
        habilitado:true
    }, {
        nome:"jose",
        idade:25,
        habilitado:true
    }
]

const verificação = (participantes)=>{
    const resultado =  participantes.filter((pessoa)=>{
       return pessoa.idade >= 18
    })
    console.log(resultado)
    const resultado1 =  participantes.every((pessoa)=>{
        return pessoa.habilitado === true
     })
     if(resultado1 === false){
       console.log(`todos precisa esta habiletado`)
     }else{
        console.log(`equipe liberada`)
     }
}

verificação(participantes)