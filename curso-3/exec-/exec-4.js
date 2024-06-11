
   const compra = [
    {
        nome : "suco" ,
        quantidade: 1,
        valor     : 1000
    },
    {
        nome: "refrigerante",
        quantidade : 1,
        valor      : 1000

    } ,
    {
        nome : "agua",
        quantidade: 1,
        valor  : 1000
    }
]

const comanda = {
    nome : "ian" ,
    idade: 30,
    compra // essa exprção e a mesma coisa de compra : compra
      
 }
 let total = 0;
for (let comanda1 of compra){
    total += comanda1.valor * comanda1.quantidade; // somando os valores que ta dentro do objeto compra 
}

const totalformatado = (total/100).toFixed(2) // modificando o valor tirando ele de sentavo para real e acrecentando 2 = 00

 console.log(`${comanda.nome} o valor a ser pago e R$${totalformatado}`)