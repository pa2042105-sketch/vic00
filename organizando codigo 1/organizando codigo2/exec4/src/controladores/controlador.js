let { instrutores1,indentificador2} = require('../bancoDeDados')

const indentificandor = (req,res )=>{
    const id = Number(req.params.id)

    const resposta = instrutores1.find((instrutor)=>{
        return instrutor.id === id
    })

    if(!resposta){
        return res.status(404).json('não extir esse intrutor')
    }

   return res.status(200).json(resposta)
   
}
const imprimindo = (req,res)=>{
    res.send(instrutores1)
}

const adicionando = (req,res)=>{
const {nome,email,status} = req.body


if(!nome){
    return res.status(400).json('nome obrigatorio')
}
if(!email){
    return res.status(400).json('email obrigatorio')
}

indentificador2++
const instrutor = {
        id:indentificador2,
        nome,
        email,
        status: status ?? true
}


instrutores1.push(instrutor)

return res.status(200).json(instrutores1)


}

const atualizando = (req,res) =>{
    const {id} = req.params
    const {nome, email,status} = req.body

    if(!nome){
        return res.status(400).json('nome e obrigatorio')
    }

    if(!email){
        return res.status(400).json('email e obrigatorio ')
    }

    const resposta = instrutores1.find((intrutor)=>{
        return intrutor.id === Number(id)
    })

    if(!resposta){
        return res.status(404).json('instrutor não existe')
    }

    resposta.nome = nome
    resposta.email = email
    resposta.status = status

  return res.status(204).send()


}

const modificandoItem = (req,res) =>{
    const {id} = req.params
    const {status} = req.body

    if(!status){
        return res.status(400).json('status e obrigatorio')
    }

    const respostar = instrutores1.find((instrutor)=>{
        return instrutor.id === Number(id)
    })

    if(!respostar){
        return status(404).json('instrutor não existe')
    }

    respostar.status = status

    return res.status(204).send()

}

const excluindo = (req,res)=>{
    const id = Number(req.params.id)

    const resposta = instrutores1.find((instrutor)=>{
        return instrutor.id === id
    })
    
    if(!resposta){
        return res.status(404).json('estrutor não existe')
    }

    instrutores1 = instrutores1.filter((instrutor)=>{
        return instrutor.id !== id
    })

    return res.status(204).send()
}

module.exports= {
     indentificandor,
     imprimindo,
     adicionando,
    atualizando,
    modificandoItem,
    excluindo
}