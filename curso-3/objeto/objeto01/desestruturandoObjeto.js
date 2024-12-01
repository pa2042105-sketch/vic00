const pessoa ={ 
     nome : "vitor",
     idade: 24,
     cnh: true,

}

// para não ter que ficar toda vez peccorendo o objeto para asseçar a chave faz o desestruturamento "desestruturando objeto "

// sendo que pode fazer de 2 forma 

//primeira

//const nome = pessoa.nome
//const idade = pessoa.idade

//console.log(nome)
//console.log(idade)

// segunda

const{idade,nome} = pessoa // particulamente forma melhor

console.log(idade,nome)