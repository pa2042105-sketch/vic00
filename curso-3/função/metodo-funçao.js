function evoluçao(idade){ //passo 2 pessoa.idade passa por codigo
    if(idade<18){
        return "jovem"
    }else if(idade<65){
        return"adulto"
    }else{
        return "idoso"
    }
}


const pessoa1={
    nome:"joão",
    altura:1.80,
    idade: 30,  //evoluçao(18),
    profissao:"estudante",
    apresentaçao: function () {
        const retorno = evoluçao(this.idade) 
console.log(`meu nome e ${this.nome} sou um  ${retorno} tenho ${this.idade} de idade e  tenho ${this.altura} de altura , sou ${this.profissao}`)

    }
}
pessoa1.apresentaçao() // uma funçao dentro de objeto significa metodo
//metodo2222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222