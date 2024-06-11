//const valorDoProduto = 100000;
//const numeroDePacelas = 7;
//const valorJaPago = 30000;
//const valorJaPagoll = valorDoProduto - valorJaPago
//const valorPacelado = valorJaPagoll/ numeroDePacelas


    //if (valorDoProduto){
    //    console.log(`menos o valor já pago a divida fica R$${valorJaPagoll} tirando o valor fica 7 pacelas de R$${valorPacelado}`);
  //  }

  // essa forma a sima foi a forma mas proxima do execicio que achei 

  const valorDoProduto = 100000 // resolução 
  const valorDePacela = 10
  const valorJaPago = 300

  const valorDePacelaEmReais = ( valorDoProduto / valorDePacela) / 100; // achando valor da pacela 
  const pacelasPagas = valorJaPago / valorDePacelaEmReais // usando valor ja pago em sima das pacelas no caso 300 sao treis pacelas assim entende o computador
// valorJaPago / valorDePacelasEmReais vai da 3 pq  300 dividido por numero de pacelas vai indentificar 3 pacelas

console.log(`resta ${valorDePacela - pacelasPagas} pacelas de ${valorDePacelaEmReais.toFixed(2)}`)


