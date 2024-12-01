const carro = [
    {
        nome:"corola",
        marca:"toyota",
        ano:2020,
        cor:"preta"
    },
    {
        nome:"argo",
        marca:"fiat",
        ano:2022,
        cor:"branco"
    },
    {
        nome:"renger",
        marca:"ford",
        ano:2019,
        cor:"preta"
    },
    {
        nome:"hinlux",
        marca:"toyota",
        ano:2024,
        cor:"branco"
    }
]

const filtrando = (carro,x) =>{
    const resultado = carro.sort((a,b)=>{
     return a[x].localeCompare(b[x]) // para atriibuir uma posição que foi indicada no agurmento da função tem qeu usar o []
       
})
    console.log(resultado)

}

filtrando(carro,'cor') // e o argumento tem que ir de forma string