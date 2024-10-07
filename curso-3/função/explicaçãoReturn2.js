function verificaçao(idade){
    if(idade>18){ 
        return true
        //e verdade que e maior de idade
        // se o console.log estiver depois dereturn nao fuciona pq depois de a pergunta ser feita e for verdade ele vouta 
    }else{
       //não e verdade que e maior de idade
       return false
    }

}

const voltandoExplicação = verificaçao(18)// estou atribuindo 20 a idade
console.log(voltandoExplicação)