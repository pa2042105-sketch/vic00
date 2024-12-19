const express = require('express')
const rotas =  express()
const {listandoPessoas,consutandoNome,adicionando,excluindo} = require('./controlador/controlador')
    
rotas.get('/consutando',listandoPessoas)
rotas.get('/consutandonome',consutandoNome)
rotas.post('/adicionando',adicionando)
rotas.delete('/excluindo',excluindo )

module.exports = rotas