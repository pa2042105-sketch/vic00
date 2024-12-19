const express = require('express')

const app = express()

const {filtrando,selecao} = require('./controladores/professores')

app.get('/home',filtrando)

app.get('/home/:id',selecao)

app.listen(3000)