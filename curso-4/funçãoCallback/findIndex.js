// o findIndex ele retorna a posição que o anuciado foi dito !

const carros = [
    {
        nome:"toyota",
        cor: "vermelho",
        ano:2022
    },
    {
        nome:"fiat",
        cor: "preto",
        ano:2022
    },
    {
        nome:"touro",
        cor: "branco",
        ano:2022
    },
    {
        nome:"gol",
        cor: "preto",
        ano:2022
    }
]

const indici = (carro,nome)=>{
    const resultado = carro.findIndex((posição)=>{
        return posição = posição.nome === nome
    })
    console.log(resultado) 
}

indici(carros,"gol")