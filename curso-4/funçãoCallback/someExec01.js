const arquivos = ["arquivo.js","arquivo2.js","arquivo.bat"]

let verificandoViros = (viros) =>{
    let boleano = viros.some((arquivos) =>{
        let arquivo = arquivos.slice(arquivos.lastIndexOf("."))
           return arquivo === ".bat" 

}
)
    
    if(boleano){
        console.log(`viros encontrado`)
    }else{
        console.log(`viros não encontrado`)
    }

}
verificandoViros(arquivos)