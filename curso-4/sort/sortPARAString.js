// localeCompare // fuciona como sort comparando uma letra com a outra e devolverndo -1 ou 1 ou 0

// para aplicar a organisação crecente a parte da primira letra do string se eu usar so o sort ele vai organizar pela tabela 
// por isso precisa comprimentar o  localeCompare dentro da função callback 

// se for usar com bastante itens de string e melhor usar dessa forma

 


const letras =["d","b","a","c","e"]

const organizando = (letra) =>{
const resultado = letra.sort((a,b)=>{
        return a.localeCompare(b) // AQUI ele esta devolvendo -1 ou 1 ou 0 igual a regrinha do stort
    })
console.log(resultado)
}

organizando(letras)

const organizando1 = (letra) =>{
    const resultado = letra.sort((a,b)=>{ 
            return a.localeCompare(b) // AQUI ele esta devolvendo -1 o a fica na frente do b ou 1 o b vai para a frente do a ou 0 se for igual ficar no mesmo lugar um do lado do outro  igual a regrinha do stort
        }) // a diferencia e que se não colocar o localCompare ele ira ordenar aparte do sort e ira seguir a tabela unicode 
             // se colocar a.localeCompare(b) ficara de ordem crecente 
             // se colocar b.localeCompare(a) ficara de ordem decrecente 
             // as duas forma ele ira compara aparte da primera letra !
    }
    
    organizando(letras)