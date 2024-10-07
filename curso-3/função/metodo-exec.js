const pessoa1={
    nome:"joão",
    altura:1.80,
    idade: 30,  //evoluçao(18),
    profissao:"estudante",
    apresentaçao: function () {
        const retorno = this.evoluçao(this.idade) 
console.log(`meu nome e ${this.nome} sou um  ${retorno} tenho ${this.idade} de idade e  tenho ${this.altura} de altura , sou ${this.profissao}`)

    },
evoluçao:function(){
    if(this.idade<18){
        return "jovem"
    }else if(this.idade<65){
        return"adulto"
    }else{
        return "idoso"
    }
}
}
    

pessoa1.apresentaçao() // uma funçao dentro de objeto significa metodo
//metodo
console.log(pessoa1.evoluçao())