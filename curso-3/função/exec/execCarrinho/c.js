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
     imprimirResumoDoCarrinho : function(){
        let itens = 0; 
        let totalValor=0;
        
        for (let x = 0; x < this.produtos.length;x++){
               itens += this.produtos[x].qtd // quando a função"metodo"  tiver dentro de um objeto , quando for acessar uma chave dentro do objeto dentro da arrays produtos tem que comparar produtos e x para acesar a chave ex: itens += this.produtos[x].qtd 
               totalValor += this.produtos[x].qtd * this.produtos[x].valorDoProduto
        
        }
        console.log(`nome do cliente ${this.nomeClinte}
                     total de itens ${itens}
                     total a pagar   ${totalValor}`)
        }


} 


carrinho.imprimirResumoDoCarrinho()