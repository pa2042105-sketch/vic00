const livro = {
    nome: "O poder do habito",
    capitulos:[
        {
            nome:"o loop do habito"
        },
        {
            nome:"o celebro ansioso"
        },
        {
            nome:"A regra de ouro da mudança de habito"
        },
        {
            nome:"habitos angulares, ou a baladade paul o´neill "
        },
        {
            nome:"statu:ks e o habito de sucesso"        
        },
        {
            nome: "O poder de uma crise"
        },
        {
            nome: "Como a target sabe o que voce quer antes que voce"
        },
        {
           nome: "a saddlebank church e o baicate aos onibus de mentgoscrt"
        },
        {
            nome: "o neorogia do livre-arbitrio "
        }
 
        ]
}

    for(let x = 0; x < livro.capitulos.length;x++) {
         livro.capitulos[x].numero =  x +1
    }

    console.log(livro)