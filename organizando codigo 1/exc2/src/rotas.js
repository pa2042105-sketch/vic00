const express = require('express')
const rotas = express()  
const {imprimindoAulas,imprimindoAulasAluno,adicionando,deleteAluno} = require('./controlador/controlador')

rotas.get('/imprimindoAulas',imprimindoAulas)

rotas.get('/imprimindoAulasAluno/:id',imprimindoAulasAluno)

rotas.post('/adicionadoAluno',adicionando)

rotas.delete('/deleteAluno/:id',deleteAluno)

module.exports = {
    rotas
}