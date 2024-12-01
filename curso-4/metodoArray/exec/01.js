const nome = "joão vitor lima dos santos"

let array = ""
let resolução =""
function nome1(nome){
    array = nome.split("") // dentro de um split se voce colocar "" sem spaço ela pega letra por letra e forma varios item de uma array
    array.reverse()  
    for (let x of array){
    resolução += x
  }
    console.log(resolução)
    
}

nome1(nome)