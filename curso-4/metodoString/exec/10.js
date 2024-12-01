// nikename 

const nikename = "Vitor Santos7"

function formatação(nikename){
let formatando = `@${nikename.toLowerCase().replace(" ","").padStart(12)}`
let formatado = ""
for (let x of formatando ){
   formatado += x
}
if (formatando.length === 0 ){
    console.log(`o Nikename so pode ter 12 caracteristica pois 1 ja e o @ kkkk Deus so fé`)
}else if(formatando.length > 13){
     console.log(`o Nikename so pode ter 12 caracteristica pois 1 ja e o @ kkkk Deus so fé`)
}else{
    console.log(`nikename autorizado`)
    console.log(formatado)
}
}
formatação(nikename)
