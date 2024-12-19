const express = require('express')
const roteador = express()
const cadastrando = require('./controladores/controlador')


roteador.patch('/instrutor/:id',cadastrando.cadastrandoAula)

roteador.put('/adicionando/:id',cadastrando.adicionando)

roteador.get('/imprimindo',cadastrando.imprimindo)

roteador.get('/imprimindoAula/:id',cadastrando.imprimindoAulas)

roteador.get('/imprimindo/:id', cadastrando.imprimindoInstrutor)

module.exports = roteador