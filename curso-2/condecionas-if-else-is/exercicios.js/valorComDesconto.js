//const formaDePagamento = "debito"
//const valorDoProduto = 150

//if(formaDePagamento === "credito" ){
  //  const desconto = valorDoProduto * 5/100
    //const valorComDesconto = valorDoProduto - desconto
    //console.log(`o desconto e de 5% do valor do produto e ficarar R$${valorComDesconto}` )
//}else if (formaDePagamento === "cheque"){
  //  const desconto = valorDoProduto * 3/100
   // const valorComDesconto = valorDoProduto - desconto
    //console.log(`O desconto e de 3% do valor do produto e ficarar R$${valorComDesconto}`);
//}else if (formaDePagamento === "debito" || formaDePagamento === "dinheiro"){
  //  const desconto = valorDoProduto * 10/100
   // const valorComDesconto = valorDoProduto - desconto
//console.log(`o desconto e de 10% do valor do produto e ficarar R$${valorComDesconto}`);
//} essa forma foi a que o primeiro professor encinou e a que eu sei 

const formaDePagamento = "cheque"
const valorDoProduto = 150

let valorComDesconto = 0  // criou uma variavel let pois pode ser modificada dentro da operação do sistema
// essa forma e a que o 2 profesol encinou 
if (formaDePagamento === "credito" ){
    valorComDesconto = valorDoProduto * 95/100 // para achar o desconto dentro da variavel ele faz contrario em ves de lançar o valor da posentagem elel lançar o quanto foi tirado !   
} else if(formaDePagamento === "cheque"){
    valorComDesconto = valorDoProduto * 97/100
}else if (formaDePagamento=== "debito"|| formaDePagamento === "dinheiro"){
    valorComDesconto = valorDoProduto *90/100
}
console.log(`o valor a ser pago e de R$${valorComDesconto}`); // primeiro criauma variavel let , depois coloca as posição de pagamento , depois 1 console.log pq a variavel pode ser modificada dependendo da situação