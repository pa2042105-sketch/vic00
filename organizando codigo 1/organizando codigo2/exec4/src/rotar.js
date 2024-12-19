const express1 = require('express')
const rotar = express1()
const instrutores = require('./controladores/controlador')

rotar.get('/indentificando/:id',instrutores.indentificandor)

rotar.get('/imprimindo',instrutores.imprimindo)

rotar.post('/adicionando', instrutores.adicionando)

rotar.put('/atualizando/:id', instrutores.atualizando)

rotar.patch('/atualizando/:id/item', instrutores.modificandoItem)

rotar.delete('/excluindo/:id',instrutores.excluindo)

module.exports = rotar