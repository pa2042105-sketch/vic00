let {livros,indice} = require('../bancoDeDados')

const imprimindo = ( req,res) =>{
 return res.json(livros)
}

const imprimindoLivro = (req,res) =>{
   const id = Number(req.params.id)
   
   if(isNaN(id)){
    return res.status(400).json('o id precisa ser um numero')
}


   const buscando = livros.find((livro)=>{
    return livro.id === id
   })


    if(!buscando){
        return res.status(400).json('o livro não foi encontrado')
    }

    res.json(buscando)

}

const adicionando = (req,res) =>{
const { titulo,autor,numPagina,ano} = req.body

if(!titulo){
    return res.status(400).json('o titulo e obrigatorio')
}
if(!autor){
    return res.status(400).json('o autor e obrigatorio')
}
if(!numPagina){
    return res.status(400).json('o numero da pagina e obrigatorio')
}
indice++
const livro = {
    
        id:indice,
        titulo,
        autor,
        ano,
        numPagina
    
}

livros.push(livro)

return res.status(200).json(livros)

}

const substituindo00 = (req,res) => {
const id = Number(req.params.id)
const {titulo,autor,ano,numPagina} = req.body

if(!titulo){
    return res.status(400).json('o titulo e obrigatorio')
}
if(!autor){
    return res.status(400).json('o autor e obrigatorio')
}
if(!numPagina){
    return res.status(400).json('o numero da pagina e obrigatorio')
}
if(!ano){
    return res.status(400).json('o ano da pagina e obrigatorio')
}

const filtrando = livros.find((livro)=>{
    return livro.id === id
})

if(!filtrando){
    return res.status(400).json('o livro não existe')
}

filtrando.id = id
filtrando.titulo = titulo
filtrando.autor = autor
filtrando.numPagina = Number(numPagina)
filtrando.ano = Number(ano)
console.log(livros)
return res.json(filtrando)

}

const excluindo = (req,res) =>{
const id = Number(req.params.id)

const filtrando = livros.find((livro)=>{
    return livro.id === id
})

if(!filtrando){
    return res.status(400).json('o livro não existe')
}

const indice = livros.findIndex((livro)=>{
    return livro.id === id
})

if(!indice){
    return res.status(400).json('o indice não existe')
}

livros.splice(indice,1)
return res.json(livros)
}

const auterandoLivro = (req,res) =>{
const id = Number(req.params.id)
const {titulo,autor,ano,numPagina} = req.body

if(!titulo){
    return res.status(400).json('o titulo e obrigatorio')
}
if(!autor){
    return res.status(400).json('o autor e obrigatorio')
}
if(!ano){
    return res.status(400).json('o numero da pagina e obrigatorio')
}

const filtrando = livros.find((livro)=>{
    return livro.id === id
})

if(!filtrando){
    return res.status(400).json('o livro não existe')
}

filtrando.titulo = titulo
filtrando.autor = autor
filtrando.ano = Number(ano)
filtrando.numPagina =  Number(numPagina) ?? filtrando.numPagina

return res.json('alteração efetuada com sucesso')
}
module.exports ={
    imprimindo,
    imprimindoLivro,
    adicionando,
    substituindo00,
    excluindo,
    auterandoLivro
    
}