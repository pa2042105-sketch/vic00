const compra = 100
const numeroDePacela = -13

if (numeroDePacela === 1){
const desconto = compra * 10/100 ;
const valorComDesconto = compra-desconto
console.log(`valor sendo avista ganha umdesconto de 10% ficando no valor de ${valorComDesconto}`);

}else if(numeroDePacela >=2 && numeroDePacela <=7) { // aprender a usar o (&&)
const compra7 = compra / numeroDePacela;
console.log(`podendo dividir de ater 7 vezes sem juros , Ficando no valor de R$${compra7}`);
    
}else if (numeroDePacela >=8 && numeroDePacela <=12){ // aprender a usar o (&&)
      const valorComJuros = (compra * (1+1/100) ** numeroDePacela).toFixed(2) //porcentagem de jurosros dentro do valor 
      const numeroDePacelasCJ = valorComJuros / numeroDePacela   
console.log(`caso seja pago de 8 vezes , entrara um juros de 1% e ficara no valor total de R$${valorComJuros} sendo que cada pacela ficara no valor de R$${numeroDePacelasCJ}`);

}else{
console.log(`numero de pacela invalido`);
}  

// compra com desconto , pacelamento sem desconto e pacelamento com juros 
