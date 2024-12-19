let {instrutores,aulas,idInstrutor,idAulas} = require('../bancoDeDados')


const cadastrandoAula = (req,res) =>{
    const id3 = Number(req.params.id)
    const {status2,titulo2} = req.body
   

const instrutor1 = instrutores.find((instrutor)=>{
return instrutor.idInstrutor === id3
})

if(!instrutor1){
    return res.status(404).json('instrutor não existe')
}

const aula1 = aulas.find((parametros)=>{
    return parametros.id_intrutores === id3
})

if(!status2){
    return res.status(404).json('o status precisa ser um texto ')
}

if(!titulo2){
    return res.status(404).json('o titulo precisa ser um texto ' )
}
aula1.status = status2
aula1.titulo = titulo2

res.json(aulas)


}

const adicionando = (req,res)=>{
const {titulo2, status2} = req.body
const id = Number(req.params.id) 

if(id > instrutores.length){
    return res.status(400).json('instrutor não existe ')
}

if(!titulo2){
    return res.status(400).json('titulo obrigatorio')
}

if(!status2){
    return res.status(400).json('status obrigatorio')
}

const testando = instrutores.find((instrutor)=>{
    return instrutor.idInstrutor === id 
})

if(!testando){
    return res.status(404).json('instrutor não existe')
}

idAulas++

const resposta = {
    id:idAulas,
    id_intrutores: id,
    titulo:titulo2,
    status:status2
  }

  aulas.push(resposta)

  return res.status(204).send()


}

const imprimindo = (req,res)=>{
    return res.json(aulas)
}

const imprimindoAulas = (req,res)=>{
   const id = Number(req.params.id)

   const respostar = aulas.find((aula)=>{
    return aula.id === id
   })

   if(!respostar){
     return res.status(400).json('aula não existe')
   }

   res.status(200).json(respostar)
}

const imprimindoInstrutor = (req,res) =>{
    const id = Number(req.params.id)
    
    if(id > instrutores.length){
        return res.status(400).json('instrutor não existe')
    }
    const resposta = instrutores.find((instrutor)=>{
        return instrutor.idInstrutor === id
    })

    if(!resposta){
        return res.status(400).json(' instrutor não existe')
    }

    const aulas2 = aulas.filter((aula)=>{
       return resposta.idInstrutor === aula.id_intrutores
    })
     
      if (aulas2.length === 0){
        return res.status(400).json('não existe aulas')
      }
      console.log(aulas2)

     if(!aulas2){
        return res.status(400).json('não existe aulas')
    }

    res.status(200).json(aulas2)
}
module.exports = {
    cadastrandoAula,
    adicionando,
    imprimindo,
    imprimindoAulas,
    imprimindoInstrutor
}  