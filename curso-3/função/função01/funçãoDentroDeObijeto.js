

const pessoa = {
    nome:"vitor",
    idade:25,
    altura:1.90,
    profiçao:"estudante",
    apresentar:function(){  // função anonima "metodo = função dentro de objeto " ela não tem nome " por isso e chmada de função anonima
     console.log(`meu nome e ${this.nome}  tenho 
        ${this.idade} anos, ${this.altura} de altura e sou ${this.profiçao} `)  // como ela e uma função anonima" função sem nonme 
        //quando for chma ela dentro do codigo al invez de colocar o nome " que ela n tem " coloca "this" que significa "este"

        // toda função dentro de um objeto não e chmada de função e sim de metodo 
        // para assesar o metodo dentro do objeto primeiro assesar o objetode pois o metodo ex: pessoa.apresentar() 
    
    }
}

pessoa.apresentar()


