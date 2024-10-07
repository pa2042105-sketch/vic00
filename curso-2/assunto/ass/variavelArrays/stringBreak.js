const nome = "tHiago" // quero saber se drento da variavel arrays tem h ou não 

let letraH = false

for (let letra of nome){  // código 
    if (letra === "h"){  // se letra for igual a h
        console.log("tem a letra h"); // vai imprimir que tem a letra h
    if(letraH = true) // se tiver letra h // e o que esse código quer dizer
        break; // esee e para não imprimir 10 ou mas mensagens quando tiver 10 ou mais h ! esse codigo ser por mais que ache 10 h so imprime uma vez
    }
}
if (letraH === false){
console.log("não tem a letra h"); // caso h não tenha (false ) na variavel nome vai imprimir essa menssagem que não tem h 
}