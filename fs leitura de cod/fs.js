//fs server para ler arquivos e não precisa baixar nem instalar ele por que ja existe dentro do node js, ele fuciona das duas formas assinclona e sinclna

// sinclona 

//const fs = require('fs')

//console.log('inicil')

//const lendoArquivo = fs.readFileSync('a.xt').toString()

//console.log(lendoArquivo)

//console.log('fim')

// essa forma abaixo e assinclona 

//fs.readFile('a.xt',(erro,date)=>{
//    if (erro){
//        console.log(erro)
//    }else{
//        console.log(date.toString())
//}
//}) // dessa forma ele vai prometer que vai execultar e al final do cod ele volta e execulta por isso o fim vai primeiro do quer o fs

//console.log('fim')

// outra forma usando o then e o catch

//const fs = require('fs/promises')

//const teste = fs.readFile('a.xt')

//teste.then((date)=>{
//    console.log(date.toString())
//})

//teste.catch((erro)=>{
//    console.log(erro)
//})

const fs = require('fs/promises')

 const função = (async function () {
    
    const a = await fs.readFile('./a.xt')

    console.log(a.toString())

 })()



