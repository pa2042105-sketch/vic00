const {produtos} = require('../bancosDeDados')
const {getStateFromZipcode} = require('utils-playground')

const imprimindo = (req,res) =>{
res.json(produtos)
}

const imprimindoProduto =(req,res) =>{
const id = Number(req.params.id)

const resposta = produtos.find((produto)=>{
    return produto.id === id
})

if(!resposta){
    return res.status(400).json('produto não encontrado')
}

return res.json(resposta)


}

const frete = async (req,res) =>{
const {id,cep} = req.params

const resposta = produtos.find((produto)=>{
    return produto.id === Number(id)
})

if(!resposta){
    return res.status(400).json('produto não encontrado')
}

const cep1 = Number(cep)
if(cep1 > 8 && cep1 < 7 ){
return res.status(400).json('o cep precisa conter 8 numeros')
}

let frete = 0

const estado = await getStateFromZipcode(cep) //
console.log(estado)
if(estado === "BA" || estado === "SE" ||estado === "AL" ||estado === "PE" ||estado === "PB" ){

frete = resposta.valor / 100 * 10 

}else if (estado === "SP" || estado === "RJ" ){

    frete = resposta.valor / 100 * 15

}else{
    frete = resposta.valor / 100 * 12
}
const resposta1 = {
    resposta,
    estado,
    frete
}
return res.json(resposta1)


}


module.exports = {
    imprimindo,
    imprimindoProduto,
    frete
}