
  const nome = {
      nome1:"joão",
      idade:25,
      profição:"estudante",
      altura:1.82
  }
function apresentção(pessoa){ //não precisa ter o mesmo nome da variavel objeto  
    console.log(`meu nome e ${pessoa.nome1} sou um jovem de ${pessoa.idade} anos , ${pessoa.altura} de altura e sou ${pessoa.profição}`)
}//dentro de console pessoa tem que tar com pessoa.nome pq vou buscar dentro de um objeto


apresentção(nome)// para conseguir acessar objeto na hora de executa o programa coloca o nome do objeto

const nome1 = {
  nome1:"lucas",
  idade:22,
  profição:"estudante",
  altura:1.70
}
apresentção(nome1)