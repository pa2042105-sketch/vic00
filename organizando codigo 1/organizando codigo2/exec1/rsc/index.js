const express = require('express')
const app = express()

const {soma,dividir,subitrair,multiplicar} = require('./controladores/calculadora')

app.get('/soma',soma)

app.get('/subitrair',subitrair)

app.get('/dividir',dividir)

app.get('/multiplicar',multiplicar)

app.listen(3000)
