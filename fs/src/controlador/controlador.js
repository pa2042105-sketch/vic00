const fs = require('fs/promises')

const adicionando = async (req,res) =>{
const {nome,idade} = req.body // busquei o parametro nome e idade

const texto = await fs.readFile('./src/bancosDeDados')  // lir o txto que ta dentro de bancosDeDados

const array = JSON.parse(texto)  // trasformei o texto em arquivo , ele voltor a ser um array

array.push({nome,idade}) // adicionei os paramentros que trouxe de req.body

const arraytx = JSON.stringify(array) // transformei em uma string novamente 

await fs.writeFile('./src/bancosDeDados',arraytx) // sobrescrevir o texto agora com 2 ou quantos for add , lembrendo que le sobrescreve o texto todo 


res.json('adicionado com susseço')

}

module.exports = {
    adicionando
}