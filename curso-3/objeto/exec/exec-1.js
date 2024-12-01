const pessoa = {
    
    nome : "jose",
    idade:30,
    altura:1.73,
    cnh: false,
    apelidos : ["junior","jr","j","aguia"]
    
}

//let cnhSOuN = ""
//if (pessoa.cnh === true ){
//    cnhSOuN = "possui cnh"s
//}else{
 //   cnhSOuN ="não possui cnh"
//}

// isso abaixo e um ternario 
let cnhSOuN = (pessoa.cnh ? "possui cnh" : "não possui cnh")


console.log(`meu nome e ${pessoa.nome} tenho ${pessoa.idade} anos, ${pessoa.altura} e ${cnhSOuN} tenho os apelidos }`)

for (let x of pessoa.apelidos){
    console.log(`-${x}`)
}