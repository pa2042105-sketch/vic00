const express = require('express')
const app = express()

app.use(express.json())

const rotar = require('./rotar')
app.use(rotar)

app.listen(4000)