const nomes = ["Airam","vitor","ana","lucas"]
let nomeSeparados = []


for (let nome of nomes){
    let letraA = nome[0]
    if(letraA === "a"||letraA ==="A"){
        nomeSeparados.push(nome)

    }
}

console.log(nomeSeparados)