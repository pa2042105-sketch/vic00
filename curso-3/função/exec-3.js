dconst pessoa1={
    nome:"joão",
    altura:1.80,
    idade: 30,  //evoluçao(18),
    profissao:"estudante"
}
apresentaçao(pessoa1)

const pessoa2={
    nome:"lucas",
    altura:1.60,
    idade: 30, //dessa forma fucionou mas o professol ensinol de outra forma (evoluçao(30)),
    profissao:"professor"
}
apresentaçao(pessoa2)

function evoluçao(idade){ //passo 2 pessoa.idade passa por codigo
    if(idade<18){
        return "jovem"
    }else if(idade<65){
        return"adulto"
    }else{
        return "idoso"
    }
}

function apresentaçao(pessoa){
    const retorno = evoluçao(pessoa.idade) // passo 1 idade vem direto de pessoa.idade passo 3 volta para evoluçao que e igial a retono
console.log(`meu nome e ${pessoa.nome} sou um  ${retorno} tenho ${pessoa.idade} de idade e  tenho ${pessoa.altura} de altura , sou ${pessoa.profissao}`)
}

