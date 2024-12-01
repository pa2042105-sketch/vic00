// every() ela confere se dentro de uma função callback os requisitos pedidos estão no ponto pedio ou execeu o limite devolendo um true ou um namber
// ele testa dotas as condiçoes se passar dentro do que foi pedido dentro do callback

const numero = [1,2,3,4,5,6,7,8]

const resultado = numero.every(function(boleano){
        return numero.length <= 7
})

console.log(resultado)