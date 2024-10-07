const alunos =[
    {
        nome:"joão",
        idade:15
    },
    {
        nome:"luca",
        idade:25
    },{
        nome:"josue",
        idade:18
    },{
        nome:"cauan",
        idade:16
    },{
        nome:"lais",
        idade:14
    },  // puchar para variaveljovem quem for jovem e para a variavel adulto quemfor adulto
]

//const jovens = []
//const adultos= []
//let variavel1= ""
//let variavel2=""
//for(let aluno of alunos){
 //   if(aluno.idade<18){
 //       variavel1 = aluno
 //       jovens.push(variavel1)

//    }else{
  //      variavel2=aluno
    //    adultos.push(variavel2)
   // }
//}
//console.log(jovens)
//console.log(adultos)
// esse exemplo de sma foi eu que fiz basiado no primeiro professor/deu certo tb

let jovens = []
let indicijovens = 0;
let adulto = []
let indiciadulto = 0;

for (let aluno of alunos){
    if ( aluno.idade <18){
        jovens[indicijovens]=aluno
         indicijovens++
    }else{
        adulto[indiciadulto] = aluno
        indiciadulto ++
    }
}
console.log(adulto)
console.log(jovens)
console.log(indicijovens)
console.log(indiciadulto)