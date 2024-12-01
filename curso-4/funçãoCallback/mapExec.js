const pessoas = [
    {
        nome:"vitor",
        sobrenome:"lima",
        idade: 25
    },
    {
        nome:"vitor",
        sobrenome:"lima",
        idade: 25
    } ,
    {
        nome:"vitor",
        sobrenome:"lima",
        idade: 25
    },
    {
        nome:"vitor",
        sobrenome:"lima",
        idade: 25
    },
    {
        nome:"vitor",
        sobrenome:"lima",
        idade: 25
    }
]

const somandoNomeSobrinome =(pessoa) =>{
    const somando = pessoa.map((resultado)=>{
       return {nomeCompleto : resultado.nome + resultado.sobrenome , idade:resultado.idade }
        // quando quiser trazer um objeto por completo tem que criar um novo !
    })  
    console.log(somando)
} 
somandoNomeSobrinome(pessoas)