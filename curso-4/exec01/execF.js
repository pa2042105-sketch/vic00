
const nome = [ "joão", "airam", "ziuda", "bia"]

const organizando = (nome) =>{
    const resultado = nome.sort((concatizando,itemArray)=>{
       

       if(concatizando.length < itemArray.length){
        return  -1
       }
       if(concatizando.length > itemArray.length){
        return 1
       }
       return 0
       
    })
    console.log(resultado)
}

organizando(nome)