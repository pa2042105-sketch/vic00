const express = require('express')
const rotas = express()
const {pokemons,pokemon} = require('./controladores/controlador')

rotas.get('/listando/:id', pokemons)
rotas.get('/detalhando/:id',pokemon)

module.exports = rotas
