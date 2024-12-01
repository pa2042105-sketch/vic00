const aluno =  {
    nome:"vitor",
    idade:25,
    altura:1.70,
    valor:10,
    prova:[
        {
          palpite:"b",
          resposta:"c"
        },
        {
            palpite:"a",
            resposta:"a"
        },
        {
            palpite:"c",
            resposta:"a"
        },
        {
            palpite:"c",
            resposta:"c"
          }
    ]
}

function correção (corrigindo){
    let erros = 0;
    let acertos = 0;
    
    for(let x of corrigindo){
    if(x.palpite === x.resposta){
       acertos++
    }else{
        erros++
    }
}
let nota = aluno.valor / aluno.prova.length
let resultadoNota = nota * acertos
console.log(`O aluno acertou ${corrigindo.nome} acertou ${acertos} e errou ${erros} e a nota dele e ${resultadoNota}`)
}
correção(aluno.prova)

//obridooooooooo DEUS aeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee


