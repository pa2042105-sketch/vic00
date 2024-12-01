

const convidados = [
    {
        nome:"vitor",
        idade: 20
    },
    {
        nome:"airan",
        idade: 19
    },
    {
        nome:"jose",
        idade: 20
    },  {
        nome:"juninho",
        idade: 21
    }
]
const teste = (convidados)=>{
let menorDeIdade = convidados.every((menor)=>{
    return menor.idade > 18
}
)
console.log(menorDeIdade)
if (menorDeIdade === false){
    console.log(`feta proibida menor de idade`)
}else{
    console.log(`festa liberada`)
}
}

teste(convidados)