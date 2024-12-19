let {alunos,indicador} = require('../bancosDaDados')

const imprimindoAulas = (req,res) =>{
 return res.status(200).json(alunos)
}

const imprimindoAulasAluno =(req,res) =>{
    const id = Number(req.params.id)
   

    if(isNaN(id)){
        return res.status(400).json('indentificador precisa senr um numero')
     }

 const aluno = alunos.find((aluno)=>{
    return aluno.id === id
 })

    if(!aluno){
        return res.status(404).json('aluno não existe')
    }

 
    res.status(200).json(aluno)

}

const adicionando = (req,res)=>{
 const conteudo = req.body
 
 if(!conteudo.neme && conteudo.neme === "" & conteudo.neme === " "){
    return res.status(400).json('o lastneme e obrigatorio')
 }

 if(!conteudo.lastneme && conteudo.lastneme === "" & conteudo.lastneme === " "){
    return res.status(400).json('o neme e obrigatorio')
 }

 if(!conteudo.idade && conteudo.idade === "" & conteudo.idade === " "){
    return res.status(400).json('o idade e obrigatorio')
 }

 if(!conteudo.curso && conteudo.curso === "" & conteudo.curso === " "){
    return res.status(400).json('o curso e obrigatorio')
 }

 if(conteudo.idade < 18){
    return res.status(400).json('alunos menores que 18 "proibido"')
 }
 indicador++

 if(alunos.length === 0 ){
    indicador = 0
 }
 const adicionandoAluno = {
    id:indicador,
    neme:conteudo.neme,
    lastneme:conteudo.lastneme,
    idade:conteudo.idade,
    curso:conteudo.curso
 }

 alunos.push(adicionandoAluno)

 return res.status(204).json()
}

const deleteAluno = (req,res) =>{
const id = Number(req.params.id)

if(isNaN(id)){
    return res.status(400).json('o numero parametro id precisa ser um numero')
}

const aluno = alunos.find((aluno)=>{
    return aluno.id === id
})

if(!aluno){
    return res.status(404).json('aluno não existe')
}

const eliminando = alunos.filter((aluno)=>{
    return aluno.id !== id
})

alunos = eliminando
res.status(200).json(aluno)

}



module.exports = {
    imprimindoAulas,
    imprimindoAulasAluno,
    adicionando,
    deleteAluno
}