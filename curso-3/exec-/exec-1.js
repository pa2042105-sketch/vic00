const outroCarro ={
    marca : "fiat" ,
    cor   : "preto",
    potencia :2.0
}

const pessoa = {
    nome : "vitor",
    idade: 75,
    altura:1.60,
    apelido : ["galego" , "jj"],
    outroCarro, // quando cria uma variavel com o mesmo nome oculta a segunda parte ex : outrocarro  // outroCarro: carro2,  // podendo atribuir tambem uma vareavel dentro do objeto
    temCNH  : true,
    carro   : {
        modelo : "toyota",
        potencia: 1.0,    // isso se chama Shorthand objeto dentro de objeto lembrando que posso fazer isso infinitamente
        cor     : "preto" 
    }
}    
console.log(pessoa.outroCarro);

console.log(pessoa.carro.modelo) // posso assesar o modelo do caro

let texto =(  pessoa.temCNH ?  "possui CNH " : "não possui cnh");
let CNH = true

  

//if(CNH === true){ simplificando o cod em sima
  //  texto = "tem CNH"
//}else{
  //  texto = "não tem CNH"
//}



 

console.log(`${pessoa.nome} tem ${pessoa.idade} idade ,  ${pessoa.altura} altura , ${texto} e apelido de 
- ${pessoa.apelido[0]}
- ${pessoa.apelido[1]}`)