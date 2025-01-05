//fs.writeFile serve para sobrescrever todo um arquivo
 const fs = require('fs/promises')

//const teste = fs.writeFile('./a.xt', "f" ,()=>{
//    console.log('ok')
//})

// dentro de uma função async await 

//const função = async function(){
//    const teste = "ff"
//    fs.writeFile('./a.xt', teste )

//}();


// pegando um argumento de post body  e adiquirindo dentro de uma array dentro do arquivo a.xt 
const express = require('express')
const app = express()
app.use(express.json())
const função = async function () {
    
   const teste = await fs.readFile('./a.xt')

   const array = JSON.parse(teste)

   console.log(array)
   

}();
