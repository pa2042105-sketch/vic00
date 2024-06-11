//const idadeDoAluno = 17;
//const acompanhado = false

  //if ( idadeDoAluno >18){
//console.log(`matricula liberada`)
//}else if (idadeDoAluno < 18 && acompanhado !== true){ // so entra na menssagem se as 2 estiver true para isso se esle estiver acompanhado  tem que ser verdade so que dentro da variavel eu uso o !== mara dar o efeito aocontrario para liberar a paasagem e nao cai dentro da proibido! 
  //  console.log("proibido matricular por ser de menor");
//}else { console.log(`matricular liberada para o menor de idade`);
//}  //essa forma foi a do primeiro rofessor

// resolução

const idadeDoAluno = 20
const acompanhado = false

if (idadeDoAluno >18 || acompanhado === true){
    console.log("matricula liberada");
}else{
    console.log("matricular proibida");
} // resolução mas simpris mas rapida essinada por o 2 professor