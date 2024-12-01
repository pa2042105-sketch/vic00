const texto = "esssa COVID e muito perigosa"

let texto2 = texto.toLowerCase()


if (texto2.includes("covid") === true ){
    console.log("comentario bloqueado por conta de palavra proibida")
}else{
    console.log("comentario autorizado")
}


