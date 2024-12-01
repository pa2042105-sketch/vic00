const produtos = [
    {
     nome:"arroz",
     valor:25   
    },
    {
        nome:"guarana",
        valor:15   
    },
    {
        nome:"feijão",
        valor:10   
    },
    {
        nome:"carne",
        valor:30   
    }
]

const produtosComDescontos = (produto) =>{
    const desconto = produtos.map((variavel)=>{
     return {nome:variavel.nome, valor: variavel.valor, desconto: (variavel.valor - variavel.valor / 100 * 10) }
    })
    console.log(desconto)
}

produtosComDescontos(produtos)