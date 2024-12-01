const nome = [ "joão", "airam", "ziuda", "bia"]

const organizando = (nome) =>{
    const resultado = nome.sort((a,b)=>{
        return b.localeCompare(a)
    })
    console.log(resultado)
}

organizando(nome)