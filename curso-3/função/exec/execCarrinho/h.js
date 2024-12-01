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
        
        for (let x = 0; x < this.produtos.length;x++){ // quando e esse for tradicional x guarda a posição do objeto 1 
               itens += this.produtos[x].qtd 
               totalValor += this.produtos[x].qtd * this.produtos[x].valorDoProduto
        
        }
        console.log(`nome do cliente ${this.nomeClinte}
                     total de itens ${itens}
                     total a pagar   ${totalValor}`)
        },
        addProdutosAoCarrinho : function (produto){
            let resultadoDeId = -1;
            for (let x = 0; x < this.produtos.length;x++){
                    if( this.produtos[x].id === produto.id){
                        resultadoDeId = x
                        break
                        }
                    }
                    
                    if ( resultadoDeId === -1){
                        this.produtos[this.produtos.length] = produto //  carrinho.produtos"[carrinho.produtos.length]" esse expreção pecorre o arrey ater o fim e depolve a ultima posição  
                    }else{
                        this.produtos[resultadoDeId].qtd += produto.qtd
                    }
            },
            imprimirDetalhe: function (){
                
                
                 
        for (let x = 0; x < this.produtos.length;x++){ // quando e esse for tradicional x guarda a posição do objeto 1 
            console.log(this.nomeClinte)
            console.log("")
            let nomeProduto = this.produtos[x].nomeProduto
            let valorProduto = this.produtos[x].qtd * this.produtos[x].valorDoProduto
            let und1 = this.produtos[x].qtd
            console.log(`item ${x +1} nome do produto ${nomeProduto} und ${und1} valor ${valorProduto}`)

          
     }
     let itens =  this.totalDeItem()
     let totalValor = this.valorApagar()
            },
            valorApagar:function(){
                let soma = 0;    
                    for (let x = 0; x < this.produtos.length;x++){
                        soma += this.produtos[x].valorDoProduto * this.produtos[x].qtd
                        }
                    console.log(`valor a pagar ${(soma/100).toFixed(2)}`)
                 },
                     totalDeItem:function(){
                        let totalDeItem = 0;
                    for (let x = 0; x < this.produtos.length;x++){
                        totalDeItem += this.produtos[x].qtd
                    }      
                    console.log(`total de item ${totalDeItem}`)
                  
                   },



} 

carrinho.imprimirResumoDoCarrinho()

const produtoExtra = {
    id:2,
    nomeProduto:"bermuda",
    qtd:1,
    valorDoProduto:2000

}

carrinho.addProdutosAoCarrinho(produtoExtra) // quando for compara 2 objeto não precisa colocar o ativar o codigo com o nome no objeto princial 
carrinho.imprimirResumoDoCarrinho()

const produtoExtra1 = {
    id:3,
    nomeProduto:"tenes",
    qtd:1,
    valorDoProduto:2000

}
carrinho.addProdutosAoCarrinho(produtoExtra1) // quando for compara 2 objeto não precisa colocar o ativar o codigo com o nome no objeto princial 
carrinho.imprimirResumoDoCarrinho()
carrinho.imprimirDetalhe()