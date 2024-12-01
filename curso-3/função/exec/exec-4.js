function faxaEtaria(idade){
    if(idade <= 18 ){
        return ("jovem")
    }else if(idade < 65){
        return("adulto")
    }else{
        return("idoso")
    }
}

function apresentaçao(pessoa1){
    const faxaEtaria1 = faxaEtaria(pessoa1.idade)
 console.log(`meu nome e ${pessoa1.nome} sou um ${faxaEtaria1} tenho ${pessoa1.idade} anos, ${pessoa1.altura} de altura e sou ${pessoa1.profiçao} `)

}

const pessoa = {
    nome:"vitor",
    idade:25,
    altura:1.90,
    profiçao:"estudante"
}

apresentaçao(pessoa)


