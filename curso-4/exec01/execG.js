const nome = [ "joão", "airam", "ziuda", "bia"]

const organizando = (nome) =>{
    const resultado = nome.reduce((concatizando,itemArray,indice,array)=>{
   // let iteem = concatizando

    //if(iteem.length < itemArray.length){
    //    iteem = itemArray
    //}

    //return iteem
    
    return itemArray.length < concatizando.length  ? concatizando : itemArray 
    })
    console.log(resultado)
}
organizando(nome)