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

let carrox = (carro1,nome) =>{
  //let resultado = []
   // for (let x of carro){
   //     if(x.nome === nome){
  //    resultado.push(x)

  return carro1.find((carro) => { // estou retornando para "carrox" o objeto todo que esta mem carros com o nome especificado 
    return carro.nome === nome  
  }
)
console.log(resultado)
}



let resultado = carrox(carros,"gol") // e para exibir ele tenho que colocar ele dentro de uma variavel para retorna o que fiz 
console.log(resultado)