const express = require('express')
const rotas = express()
const {imprimindo,imprimindoLivro,adicionando,substituindo00,excluindo,auterandoLivro} = require('./controladores/biblioteca')

rotas.get('/imprimindo',imprimindo)
rotas.get('/imprimindoLivro/:id',imprimindoLivro)
rotas.post('/adicionando',adicionando)
rotas.put('/substituindo1/:id', substituindo00)
rotas.delete('/excluindo/:id',excluindo)
rotas.patch('/auterandoLivro/:id',auterandoLivro)
module.exports = rotas