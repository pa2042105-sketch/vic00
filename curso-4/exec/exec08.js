const frutas = ["uvA","liMão","mAnga","banana","goibA"]

const corrigindo = (fruta)=>{
let indice = 0
    const resposta = fruta.map((item,indice)=>{ // indeice devolve o imdice de cada item de uma array
        //indice++
        let resolução = `${indice} - ${item.slice(0,1).toUpperCase()}${item.slice(1).toLowerCase()}` 
        return resolução  
    })
console.log(resposta.join(", ")  )
}
corrigindo(frutas)