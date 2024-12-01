//const foto=  "foto da familia.png.pdf"

//function verificação(foto){
//if(foto.includes("pdf", (foto.length - 4) ) === true ){
//    console.log(`foto permitida`)
//}else if (foto.includes("png",(foto.length - 4)) === true ){
//    console.log(`foto proibida`) 
//}
//}

//verificação(foto)

// essa forma m sima eu qu fiz 
// embaixo foi o professor 
const foto=  "foto da familia.pdf.png"

function verificação(foto){
  const exetenção = foto.slice(foto.lastIndexOf("."))

    if(exetenção === "png"||exetenção === "jpg"||exetenção === "lpeg"||exetenção === "png" ){
    console.log(`foto permitida`)
}else{
    console.log(`foto proibida`) 
}
}

verificação(foto)

