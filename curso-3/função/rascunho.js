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
     verificandoId:function(produto){
        let verificacaoDeId = -1 
        for (let x = 0; x < this.produtos.length;x++){
            if(this.produtos[x].id === produto.id){
             verificacaoDeId = x
             break
        }
     }

     if( verificacaoDeId === -1){
        this.produtos[this.produtos.length] = produto
     }else{
        this.produtos[verificacaoDeId].qtd += produto.qtd
     }
     
    },
imprimindoDetalhe:function(){
     console.log(this.nomeClinte)
    this.totalDeItem()
    let valorDosProdutos = 0 
    for(let x =0; x< this.produtos.length;x++){ 
       valorDosProdutos = this.produtos[x].valorDoProduto * this.produtos[x].qtd
        console.log(` nome do produtos ${this.produtos[x].nomeProduto},unidades ${this.produtos[x].qtd} valor total a ser pago ${valorDosProdutos}`)
    }
    this.valorApagar()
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
   desconto:function(){
  
    
  let menor = 9999999
    for (let x of this.produtos){ 
       if (x.valorDoProduto < menor){
            menor = x.valorDoProduto  
         }
         console.log(menor)
         }
    let soma1 =0;
         for (let x = 0; x < this.produtos.length;x++){
            soma1 += this.produtos[x].valorDoProduto * this.produtos[x].qtd
    }
    let item1
    for (let x = 0; x < this.produtos.length;x++){
       item1 += this.produtos[x].qtd
    }
let desconto =0;
    if ( item1 < 5){
    
    }else{
        desconto =  (soma1/100).toFixed(2) - (menor/100).toFixed(2)
    }
    console.log(`valor com desconto 1 "compra feita acima de 5 itens o de menor valor sai grates" R$${desconto}`)
    let desconto1 = 0;    
    let somaDesconto
    if ( soma1 >= 100){
       desconto1 =  soma1 / 10
       somaDesconto = soma1 - desconto1
    }
   console.log(`valor com desconto 2 "acima de compra efetuada no valor de R$100.00 ganha 10% de deconto " valor com desconto ${(somaDesconto/100).toFixed(2)}`)
},
        
        
        }

         
const produtoExtra = {
    
        id:2,
        nomeProduto:"bermuda",
        qtd:1,
        valorDoProduto:2000    
}
const produtoExtra5 = {
    
    id:2,
    nomeProduto:"bermuda",
    qtd:1,
    valorDoProduto:2000    
}
carrinho.verificandoId(produtoExtra)
carrinho.imprimindoDetalhe()
const produtoExtra1 = {
    
    id:3,
    nomeProduto:"tenes",
    qtd:1,
    valorDoProduto:1000    
}

carrinho.verificandoId(produtoExtra5)
carrinho.verificandoId(produtoExtra1)
carrinho.imprimindoDetalhe() 
carrinho.desconto()