const express = require('express')
const rotas = express()
const {adicionando} = require('./controlador/controlador')

rotas.post('/adicionando', adicionando)

module.exports = rotas