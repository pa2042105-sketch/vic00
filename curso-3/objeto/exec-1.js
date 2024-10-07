const objeto = {
    
    nome : "vitor",
    idade : 17,
    altura : 1.75,
    temCnh: true ,
    apelidos : ["VTT","Aguia","j."]
    
}

let textoCnh = objeto.temCnh ? "possui CNH" : "não possui CNH" ;

//if(objeto.temCnh === true){
//textoCnh = "possui CNH"
//}else{
//textoCnh = "não possui CNH"
//}

console.log(`${objeto.nome} tem ${objeto.idade} anos, ${objeto.altura} de altura , ${textoCnh} `)
for (let tmj of objeto.apelidos){
    console.log(`${tmj}`)
}