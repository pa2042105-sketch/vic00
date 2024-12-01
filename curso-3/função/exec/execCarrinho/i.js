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
            return soma
            console.log(`valor a pagar ${(soma/100).toFixed(2)}`)
        },
      totalDeItem:function(){
            let totalDeItem = 0;
            for (let x = 0; x < this.produtos.length;x++){
            totalDeItem += this.produtos[x].qtd
                         
        }
            return totalDeItem      
            console.log(`total de item ${totalDeItem}`)
                  
        },
        desconto:function(){
  
            let soma1 =  this.valorApagar()
            let item1 = this.totalDeItem()
            //let menor = 9999999
           // for (let x of this.produtos){ 
            //if (x.valorDoProduto < menor){
            //menor = x.valorDoProduto  
        //}
        let menor = 0;
           if(item1 >= 5){
             menor = this.produtos[0].valorDoProduto
        for (let x = 1; x < this.produtos.length;x++){
            if (this.produtos[x].valorDoProduto < menor){
                menor = this.produtos[x].valorDoProduto
             }
            }
        }
        

          
                          
        
            //let desconto =0;
            //if ( item1 >= 5){
            //desconto =  (soma1/100).toFixed(2) - (menor/100).toFixed(2)
            //console.log(`valor com desconto 1 "compra feita acima de 5 itens o de menor valor sai grates" R$${desconto}`)
            //}else{
              //  console.log(`valor total a pagar ${soma1}`)
            //}
            
                      
                      
                      
                      
            let desconto1 = 0;    
            //let somaDesconto
      
           //if ( soma1 >= 10000){
           //desconto1 =  soma1 / 10
           //somaDesconto = soma1 - desconto1
                    
          // console.log(`valor com desconto 2 "acima de compra efetuada no valor de R$100.00 ganha 10% de deconto " valor com desconto ${(somaDesconto/100).toFixed(2)}`)
        //}

        if (soma1 >= 10000){
            desconto1 = soma1 * 0.1
        }

        return desconto1 > menor ? desconto1: menor
        }
    }

       

carrinho.imprimirResumoDoCarrinho()

const produtoExtra = {
    id:2,
    nomeProduto:"bermuda",
    qtd:2,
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
console.log(carrinho.desconto())
