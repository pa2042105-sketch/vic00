const texto = "Aprenda a progamar do zero na cubos academy"

function transformaTextoEmUrl (texto1){
    let array = texto1.split(` `)
    let url = "";
for (let x = 0  ; x < array.length;x++ ){
   if(x > 0 ){
    url += `-${array[x]}`
   }else{
    url += `${array[x]}`
   }
}
    
console.log(url.toLowerCase(url))
}
transformaTextoEmUrl(texto)