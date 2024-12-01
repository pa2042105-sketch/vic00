//const cpf = "*123.456.789-77/.55;"
//let cpff = ""
//for ( let x of cpf){
   
  //  if(x === "1" ){
  //      cpff += x
  //  }else if ( x === "2"){
  //      cpff += x
  //  }else if ( x === "3"){
  //      cpff += x
  //  }else if ( x === "4"){
  //      cpff += x
  //  }else if ( x === "5"){
  //      cpff += x
  //  }else if ( x === "6"){
  //      cpff += x
  //  }else if ( x === "7"){
  //      cpff += x
  //  }else if ( x === "8"){
  //      cpff += x
  //  }else if ( x === "9"){
  //      cpff += x
  //  }else if ( x === "0"){
  //      cpff += x
  //  }
        

//}
//console.log(cpff)

// essa forma em sima foi a minha ! 
// A proxima e o exemplo do professor 

const cpf = "123.456.789-77@/"
function cpf1(cpf){
let cpfFormatando = cpf.replace("-","").replace("@","").replace("/","").split(".")
let cpfFormatado = ""

for (let x of cpfFormatando){
    cpfFormatado += x
}
console.log(cpfFormatado)
// colocando um ponto dentro de split(".") ele quebra formando varias arrays aparte de cada ponto no caso ele anula o ponto 
// quando coloca uma estring vasia dentro de replace() ela remove
// trasformando ela em uma rray e pecorrendo ela 
// adiciona um por um!  

}
cpf1(cpf)