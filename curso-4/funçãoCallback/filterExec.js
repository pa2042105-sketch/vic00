const professores = [
    {
        nome:"vitor",
        stack:"backend"
    },
    {
        nome:"lucas",
        stack:"frontend"
    }, {
        nome:"diego",
        stack:"backend"
    }, {
        nome:"rodrigo",
        stack:"backend"
    }, {
        nome:"jean",
        stack:"frontend"
    }, {
        nome:"airan",
        stack:"frontend"
    }
]

const separando = (professor) =>{
    const resultadoBack = professor.filter((separou)=>{
       return separou = separou.stack ===  "backend"
    })
    console.log(resultadoBack)
    const resultadoFront = professor.filter((separou)=>{
        return separou = separou.stack === "frontend" 
     })
     console.log(resultadoFront)
    
}
separando(professores)