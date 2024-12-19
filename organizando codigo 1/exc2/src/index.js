const express = require('express')
const { senha } = require('./intermediarios.js')
const {rotas} = require('./rotas.js')
const app = express()


app.use(express.json())

app.use(senha)
app.use(rotas)

app.listen(6000)