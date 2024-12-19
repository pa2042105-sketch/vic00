const soma = (req,res) =>{
    const {n1,n2} = req.query
     

    let resultado = 0
    if(!isNaN((Number(n1)))&&!isNaN(Number(n2))){ // o isNaN ele verifica se não e um numero 
     return res.send( `${Number(n1) + Number(n2)}`) 
    }

    
    res.send("precisa ser um numero")

}

const dividir = (req,res) =>{
    const {n1,n2} = req.query
     

    let resultado = 0
    if(!isNaN((Number(n1)))&&!isNaN(Number(n2))){
     return res.send( `${Number(n1) / Number(n2)}`) 
    }

    
    res.send("precisa ser um numero")
    
}

const multiplicar = (req,res) =>{
    const {n1,n2} = req.query
     

    let resultado = 0
    if(!isNaN((Number(n1)))&&!isNaN(Number(n2))){
     return res.send( `${Number(n1) * Number(n2)}`) 
    }

    
    res.send("precisa ser um numero")
    
}

const subitrair = (req,res) =>{
    const {n1,n2} = req.query
     

    let resultado = 0
    if(!isNaN((Number(n1)))&&!isNaN(Number(n2))){
     return res.send( `${Number(n1) - Number(n2)}`) 
    }

    
    res.send("precisa ser um numero")
    
}

module.exports = {
soma,
dividir,
subitrair,
multiplicar
}