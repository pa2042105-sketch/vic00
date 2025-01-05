//const {getCityFromZipcode, getStateFromZipcode} = require('utils-playground')
//const cideade = getCiteFronZipcode('40800010') //  guardando a cidade dentro da variavel cidade , só que cidade nesse momnto so esta informando que em algum momento ela vai execultar o codigo isso e programa assiclono

const { getCityFromZipcode, getStateFromZipcode } = require("utils-playground");

//console.log("inicil")

//const cidade = getCityFromZipcode('40800010').then((cidade)=>{ // como ela e um coigo assiclono ele promete que vai me devolver a cidade mas so execulta depois da ultima linha ser pecorrida  
//    console.log(cidade)  // then e o codico que devolve a cidade
//}).catch((erro)=>{  //catch e o codigo que devolve o erro caso a cidade não for encontrada caso o cep esteja errado entre outras informação sobre erro
//    console.log(erro)
//})

// podendo usar ele separados tambem dessa forma abaixo
//const cidade = getCityFromZipcode('40800010')

//cidade.then((cidade)=>{
//    console.log(cidade)
//})

//cidade.catch((erro)=>{
//    console.log(erro)
//})
//console.log(cidade) // aquie ele vai imprimir pending que significa uma promessar 
//console.log("fim")


// essa e uma ferramenta de uma blibioteca para descobrir a cidade de um cep


// como eles são metodos assiclono eles execulta os metodos paralelamente para manter uma ordem de execução deve se colocar uma dentro da outra nesse caso ela vai sguir a ordem ex:

//const cidade = getCityFromZipcode('40800010').then((cidade)=>{ // como ela e um coigo assiclono ele promete que vai me devolver a cidade mas so execulta depois da ultima linha ser pecorrida  
 //   console.log(cidade)  // then e o codico que devolve a cidade
 //   const estado = getStateFromZipcode('40800010').then((estado)=>{  //getStateFromZipcode esse metodo serve para encontra o estado do cep
 //       console.log(estado)
 //       const estado1 = getStateFromZipcode('40800010').then((estado)=>{  //getStateFromZipcode esse metodo serve para encontra o estado do cep
 //           console.log(estado)
 //           const estado2 = getStateFromZipcode('40800010').then((estado)=>{  //getStateFromZipcode esse metodo serve para encontra o estado do cep
 //               console.log(estado)
//            })  
            
//            // como voce percebe dessa maneira o codio vai ficar lateral e vai ficar dificil de ler então essa forma e uma forma errada de exeulta o codigo 
//        })
//    })
    
//}).catch((erro)=>{  //catch e o codigo que devolve o erro caso a cidade não for encontrada caso o cep esteja errado entre outras informação sobre erro
//    console.log(erro)
//})


// para consseguimos execulta um metodo asiclono de forma siclono para não precisar colocar uma dentro da outra e o codigo ficar desorganizado como no exempro assima 
// usamos a função anonima que e feito dessa forma abaixo !

//(function(){

//})(); // chamndo a função anonima

// uma função normal para ser execultada precisar ser chamada como voce ja sabe 
// uma função anonima logo depois dela ela ja e chamada 

// para usar metodo assinclono de forma siclono tem que usar o :
// async/ await
// dentro de uma função anonima dessa forma 

const teste = async function(){
    const cidade = await getCityFromZipcode('40800010')
    console.log(cidade)

    const estado = await getStateFromZipcode('40800010')
    console.log(estado)
}();

// dessa forma ela vai ser execultada ma apos a outra um metodo assinclono usado dentro da função se torna sinclono

