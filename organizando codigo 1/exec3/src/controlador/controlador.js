const {listas} = require('../bancoDeDados')

const listandoPessoas = (req,res) =>{
return res.json(listas)
}

const consutandoNome = (req,res) =>{
    const {nome} = req.query

const resposta = listas.find((convidado)=>{
    return convidado.nome === nome
})

if(!resposta){
    return res.status(400).json('nome não se encontra na lista')
}

return res.json(resposta)

}

const adicionando = (req,res) =>{
    const {nome} = req.body

    if(!nome){
        return res.status(400).json('precisa informa o nome')
    }

    const resposta = listas.find((convidado)=>{
        return convidado.nome === nome
    })

    if(resposta){
        return res.status(400).json('o nome ja existe')
    }

    const nome1 = {
        nome: nome
    }

    listas.push(nome1)

    res.json('tudo ok')
}

const excluindo = (req,res) =>{
    const {nome} = req.body

const resposta1 = listas.findIndex((convidado)=>{
    return convidado.nome === nome
})
console.log(resposta1)
    if(resposta1 === -1){
        return res.status(400).json('convidado não existe')
    }

    listas.splice(resposta1,1)

return res.status(200).json(listas)


}


module.exports = {
listandoPessoas,
consutandoNome,
adicionando,
excluindo
}