const livro = {
    nome : "o poder do habito",
    capitulos: [
        
    {
        numero:01,
        nome:"o loop do habito"
        

    },
        
    {
        numero:02,
        nome:"o celebro ansioso"
        

    },
        
    {
        numero:03,
        nome:"a regra de ouro da mudança de habito"
        

    },
        
    {
        numero:04,
        nome:"habitos angulares, oua balada de paul 0neill"

        

    },
        
    {
        numero:05,
        nome:"starbuckse e o habito de sucsso"
        

    },
        
    {
        numero:06,
        nome:"o poder de uma crise"
        

    },
        
    {
        numero:07,
        nome:"como a target sabe o que voce que antes que voce saibar"

        

    },
        
    {
        numero:08,
        nome:"a saddleback church , e o boicote aos onibus de montgomety "
        

    },
        
    {
        numero:09,
        nome:"a neorogia do lirvre-arbitrio"
        

    },
    ]
}
//numerando os capitulos do livro
for (let i = 0; i < livro.capitulos.length;i ++){
    livro.capitulos[i].numeros=i+1; // vai acrencentar numeros em cada capitulo do livro
}
console.log(livro)