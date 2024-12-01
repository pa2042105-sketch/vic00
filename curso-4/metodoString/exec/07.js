function numeroDeCelular(tel){   
    let telx = String(tel) 
    let telComDD = "" ;
    let dd = "71"
    let os4Primeriro = telx.slice(0,4)
    let os4Ultimo = telx.slice(4)
    if (telx.length === 8){
        telComDD = (`9${os4Primeriro}-${os4Ultimo}`)
    }
    if (telx.length === 9){
        telComDD = (`${os4Primeriro}-${os4Ultimo}`)
    }
        
    for(let x = 0; x < telx.length;x++){
        if(telx[0] === "7" && telx[1] === "1"){
      
            if (telx.length === 10) {
        telComDD = (`${dd} 9${os4Primeriro}-${os4Ultimo}`)
        break
    } else{
        console.log(`numero invalido `)
    }

}
    

}
    console.log(telComDD)
}

numeroDeCelular(8552244510)
