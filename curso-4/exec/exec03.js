const lista = ["arroz","fijão","mamao","cerveja"]

const proibição = (listas) =>{
    const x = listas.some((item)=>{
        return item === "voldca" || item === "cerveja"
    })
    if(x){
        console.log(`posui item com venda proibida`)
    }else{
        console.log(`listra liberada`)
    }
}
proibição(lista)