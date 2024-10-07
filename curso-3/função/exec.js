function alteraçao(pessoas){
if(pessoas.idade<18){
    console.log(`meu nome e ${pessoas.nome} tenho ${pessoas.idade} idade e sou jovem, minha profissao e ${pessoas.profissao}`)

}else if(pessoas.idade<65){
    console.log(`meu nome e ${pessoas.nome} tenho ${pessoas.idade} idade e sou adulto, minha profissao e ${pessoas.profissao}`)
}else{
    console.log(`meu nome e ${pessoas.nome} tenho${pessoas.idade} idade e sou idoso, minha profissao e ${pessoas.profissao}`)
}
}


const pessoa1={
    nome:"joao",
    idade:15,
    profissao:"estudante"
}
alteraçao(pessoa1)

const pessoa2={
    nome:"luca",
    idade:24,
    profissao:"professor"
}
alteraçao(pessoa2)

const pessoa3={
    nome:"josue",
    idade:66,
    profissao:"programador"
}
alteraçao(pessoa3)