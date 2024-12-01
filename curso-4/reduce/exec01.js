const nome = [
    {
     id:123,
     nome:"joão",
     idade:23
    },
    {
        id:321,
        nome:"airam",
        idade:30,
    },
    {
        id:213,
        nome:"lucas",
        idade:24
    },
    {
        id:312,
        nome:"jean",
        idade:10
    }
]

const encontrando = (nome) =>{
    const resultado = nome.reduce((acumulador,itemAtual,idice,array)=>{
     let ehMaior = acumulador
     
     if(itemAtual.idade > ehMaior.idade ){
        ehMaior = itemAtual
     }
     return ehMaior
    })
    console.log(resultado)
} 
encontrando(nome)