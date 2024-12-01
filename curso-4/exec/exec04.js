const numero = [2,4,6,8,1]

const verificando = ( numeros) =>{
    const resultado = numeros.every((item)=>{
        return  item % 2 === 0
    })
    if(resultado === false){
        console.log(`numero impa na aria `)
    }else{
        console.log(`array par liberada`)
    }

}

verificando(numero)
        