const biblioteca = ["guerra e paz "," A montanha mágica" , "100 anos de solidão ","Dom quixote" ]

const posição = (livro,nome)=>{
    let resultado = livro.findIndex((posição)=>{
        return posição === nome
    })
    console.log(resultado + 1)
}

posição(biblioteca,"Dom quixote")