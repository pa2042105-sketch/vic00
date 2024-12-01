const numero = [-111,123,-147,258,-369]

const separando =(numro)=>{
    const resultado = numero.filter((numero1)=>{
        return numero1 >=0
    })
    console.log(resultado.join( ", "))
}
separando(numero)