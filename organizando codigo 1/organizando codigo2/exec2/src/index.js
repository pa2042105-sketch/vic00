const express = require('express')
const app = express()
const {regra,remover,adicionar} = require('./controladores/jogo')
//const {vez} = require('./intermediario')
//app.use(vez)

app.get('/remover',remover)

app.get('/adicionar',adicionar)

app.get('/jogo',regra)

app.listen(8000)