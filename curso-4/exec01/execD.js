
const nome = [ "joão", "airam", "ziuda", "bia"]

const organizando = (nome) =>{
    const resultado = nome.sort((a,b)=>{
        return a.localeCompare(b)
    })
    console.log(resultado)
}

organizando(nome)