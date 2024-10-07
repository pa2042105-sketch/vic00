const objeto ={
    martelo : 1,
    prego   : 10
}

const kitsocorro ={
    remededio : 2,
    bandede   : 3 
}
// quero juntar esses dois objeto em um so = usando a espreção ... que se chama (spread operador)

const juntando = {
    ...objeto,
    ...kitsocorro
}
console.log(juntando)