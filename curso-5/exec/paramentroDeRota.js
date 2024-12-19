const express = require('express')

const app = express()

const professores = [
    {id:1,nome:"vitor",stack:"backend"},
    {id:2,nome:"lucas",stack:"frontend"},
    {id:3,nome:"jean",stack:"backend"},
    {id:4,nome:"diego",stack:"frontend"},
]

app.get('/home',(requisicao,resposta)=>{
 console.log(requisicao.params)
    resposta.send(professores)

}) 

app.get('/home/:id',(req,res)=>{
    const professorencontrado = professores.find((encontrando)=>{
           return  encontrando.id === Number(req.params.id)
    })
       res.send(professorencontrado)
   
   }) 

app.listen(3000)
//app.get cria uma rota para o meu servidor com o verbo get levando dois argumentos o primeiro e a rota e o segundo e uma função que vai mantipular a requisição que vai chegar aqui no meu servidor essa função vai ter 2 argumentos "requisição" e "resposta"
// app.get('/',(requisição, resposta)=>{
//    })