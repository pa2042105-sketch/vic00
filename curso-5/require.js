//require ele serve para exporta uma biblioteca ou um arquivo 
// para exporta um arquivo preciso importa o arquivo com module.exports 

// vou exporta um arquivo do index.js e vou importar em require 

const {uniq} = require('lodash') 

//const array = require('./module.exports.index.js') para não ficar usando a expreção array.arrayNumeros
const {arrayNumeros,arrayLetras}= require('./module.exports.index.js') // e so desestruturar o objeto na hora da importação
console.log(arrayLetras) // e so usar agora arrayLetras 
console.log(arrayNumeros)


const arraymodificadon = uniq(arrayNumeros)
const arraymodificadol = uniq(arrayLetras)
console.log(arraymodificadon)
console.log(arraymodificadol)

