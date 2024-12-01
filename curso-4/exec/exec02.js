const nomes = ["abcd","abcd","abcd","abc","1","1"]

const limite = (nome) =>{
    const nome1 = nome.some((verificando)=>{
           return verificando.length > 5
    })
    if(nome1 === true){
        console.log(`nome com mais de 5 caracteristica`)
    }else{
        console.log(`array liberada`)
    }
console.log(nome1)
}

limite(nomes)