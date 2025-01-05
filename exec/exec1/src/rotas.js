const express = require('express')
const rotas = express()
const {imprimindo,imprimindoProduto,frete} = require('./controlador/controlador')

rotas.get('/imprimindo',imprimindo)
rotas.get('/imprimindoProduto/:id',imprimindoProduto)
rotas.get('/frete/:id/frete/:cep',frete)

module.exports = rotas