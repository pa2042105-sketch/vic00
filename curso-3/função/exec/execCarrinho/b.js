const carrinho = {
    nomeClinte:"vitor",
    produtos:[
        {
            id:1,
            nomeProduto:"camisa",
            qtd:1,
            valorDoProduto:5000

        },
        {
            id:2,
            nomeProduto:"bermuda",
            qtd:1,
            valorDoProduto:2000

        }    
    ],

}

function imprimirResumoDoCarrinho (carrinho){
let itens = 0; 
let totalValor=0;

for (let x of carrinho.produtos){
       itens += x.qtd // ja quando a função esta fora do objeto para acesar a chave do objeto dentro do arrays produtos não precisa comprar produtos a x , e so compar x e ir ater a chave ex: x.qtd 
       totalValor += x.qtd * x.valorDoProduto

}
console.log(`nome do cliente ${carrinho.produtos.nomeClinte}
             total de itens ${itens}
             total a pagar   ${totalValor}`)
}
imprimirResumoDoCarrinho(carrinho)