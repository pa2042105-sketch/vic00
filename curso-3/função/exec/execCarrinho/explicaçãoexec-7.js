const carrinho= {
    nomeDoCliente:"lucas",
    produtos:[
        {
            id:1,
            nome: "bermuda",
            qtd: 3,
            precounit: 5000
        },
        {
            id:2,
            nome: "camisa",
            qtd: 3,
            precounit: 3000
        }
    ],imprimindoResumoDoCarrinho:function(carrinho){ 
        let soma =0;
        let qtdProdutos = 0;
        for ( let x of carrinho.produtos){  
            soma += x.precounit * x.qtd
            qtdProdutos = qtdProdutos + x.qtd
            }
            console.log(`a quantidade de produtos e ${qtdProdutos}`)
            console.log(`o valor total a pagar e ${(soma/100).toFixed(2)}`)
            console.log(`o nome do dono do carrinho e ${this.nomeDoCliente}`)
    }
    


}
carrinho.imprimindoResumoDoCarrinho(carrinho)
function addProdutosAoCarrinho(carrinho,produto){ // guarda 2 argumento carrinho,produto carrinho pq vou compara o id do carrinho e produto pq vou compara o id do carrinho
  let encontrandoIdDoCarrinho = -1; // se  id doproduto não for igual a id do novo produto ele vai continuar -1 por quer não achou o produto 
  
    for(let i = 0; i < carrinho.produtos.length ; i ++ ){ // pecorrir os produtos
     if(carrinho.produtos[i].id === produto.id){  //  se carrinho.produtos[i].id"id dos produtos da arrays" === produto.id "id do produto que vai ser acrcentado dentro do arrays"  
                                                // uso o [i] dntrode produtos[i] qor quando eu pecorri produtos no for [i] pecorre cada um das chaves dentro do arrys produtos
        encontrandoIdDoCarrinho = i // se o id do produto for igual o id do novo produto vou garda ele dentro da variavel     
        break // ja achuei se os id são igual ou não ja posso finalizar a função   
    } 
  }

  if(encontrandoIdDoCarrinho === -1){ // se encontrandoIdDoCarrinho for === -1 ele não achou o produto
    carrinho.produtos[carrinho.produtos.length] = produto // como eu quero acrencentar o produto na ultima posição esse cod [carrinho.produtos.length] retprna a ultima posição como no carrinho eu so teho 2 produdos na posição 0 e 1 ele ele retorna a posição 2 que e a ultima!
  } else {// se le não achou o produto ele vai acrecentar o novo produto
    carrinho.produtos[encontrandoIdDoCarrinho].qtd += produto.qtd;
}
}
const produtosExtra = 
    {
    id:2,
    nome: "camisa",
    qtd: 2,
    precounit: 5000
    }
    const produtosExtra1 = 
    {
    id:2,
    nome: "camisa",
    qtd: 2,
    precounit: 5000
    }
   
    addProdutosAoCarrinho(carrinho,produtosExtra)
   











//function imprimindoResumoDoCarrinho(cliente){ 
   // let soma =0;
   // qtdProdutos = 0;
   // for ( let x of cliente){
     //   soma += x.precounit * x.qtd
      //  qtdProdutos = qtdProdutos + x.qtd
      //  }
      //  console.log(`a quantidade de produtos e ${qtdProdutos}`)
      //  console.log(`o valor total a pagar e ${(soma/100).toFixed(2)}`)
      //  console.log(`o nome do dono do carrinho e${carrinho.nomeDoCliente}`)
//}

