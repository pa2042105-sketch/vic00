const nome = ["vitor","airan","lucas","ana"]

const separando = (nome) =>{
    const resultado = nome.filter((item)=>{
        return item.slice(0,1)  === "a" && "A"
    })
    console.log(resultado.join(", "))
}

separando(nome)