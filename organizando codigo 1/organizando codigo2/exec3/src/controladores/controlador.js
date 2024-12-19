const {imoveis} = require('../bancoDeDados')

const imprimindo = (req,res) =>{
    return res.send(imoveis)
}


const indentificador =  (req,res) =>{
const id1 = Number(req.params.id)

const resposta = imoveis.find((id)=>{
    return id.id === id1
})

return res.send(resposta)

}

module.exports = {
    indentificador,
    imprimindo 
}

