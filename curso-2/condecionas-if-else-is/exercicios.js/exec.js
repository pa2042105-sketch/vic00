const valor = 100
const numeroDaPacela = 1

if (numeroDaPacela === 1) {
    // avista com 10 % de desconto
    const desconto = valor * 10 / 100 ;
    const valorAPagar = valor - desconto;
    console.log(`comprando avista ganha um grande desconto de 10% ficando no valor de R$${valorAPagar}`)
}else{
const valorPacelado = (valor / numeroDaPacela).toFixed(2);
console.log(`caso seja pacelado de ${numeroDaPacela} , ficarar no valor de R$${valorPacelado}`);

} 
// o numero que aparece depois do ponto  decimal ex = 33.33578 = 33.33
// nummobj.tofixed(digitos do decimal)  
// dentro da operação = {   (valor / numeroDaPacela).toFixed(2)   }