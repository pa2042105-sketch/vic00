const cidades = ["salvador","são paulo","recife",]

const filtrando = (cidades) =>{
    const resultado = cidades.filter((cidade)=>{
        return cidade.length <= 8
    })
    console.log(resultado.join(", "))
}

filtrando(cidades)