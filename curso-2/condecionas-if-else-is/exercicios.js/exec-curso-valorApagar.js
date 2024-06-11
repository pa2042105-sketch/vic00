
const renda = 300000;
const totalPagoPeloAluno = 1000000;
const valorPacela = 12;

if(valorPacela >60) {
    console.log("isento pelo numero da pacela ");
}else if(totalPagoPeloAluno >= 1800000){
    console.log(`voce ja quitou a divida do curso`)
} else if(renda <= 200000){
    console.log(`a pacela nesse mes ficara por 0 reais por nao ter uma renda mainho que 2.00000`)
}else{
    const valorPagoPorPacela = (renda / 100) * 18/100;
        console.log(`o valor pago por mes e deR$${valorPagoPorPacela}`);
}
