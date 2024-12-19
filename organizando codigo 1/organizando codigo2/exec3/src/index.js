const express = require('express')
const app = express()

const {imprimindo,indentificador} = require('./controladores/controlador')

app.get('/imprimindo',imprimindo)
app.get('/indentificandor/:id',indentificador)

app.listen(1000)