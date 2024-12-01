// o map ele passa por cada elemento de uma array e executa o que foi pedido dentro da função callback
// o resultado vai ser enviado para uma nova array deixando a outra ntaquita
const numeros = [1,2,3,4,5]

const executando = (numero) =>{
    const multiplicando = numero.map((elemento)=>{
        return elemento * 2 
    })
    console.log(multiplicando)
}

executando(numeros)