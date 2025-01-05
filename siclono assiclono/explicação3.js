const express = require('express')
const app = express()
const {getPackageDescriptionNpm} = require('utils-playground')
app.use(express.json())

app.get('/teste/:nome',async (req,res)=>{
const {nome} = req.params
console.log(nome)
    const resposta = await getPackageDescriptionNpm(nome)
     
    res.send(resposta)
})

app.listen(3000)