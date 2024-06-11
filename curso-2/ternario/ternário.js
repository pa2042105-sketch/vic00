{const saldo = 10

if (saldo === 1){
    console.log(`voce tem saldo de ${saldo} real`);
}else{
console.log(`voce tem saldo de ${saldo} rais `);
}
}
// se caso for 1  real vai sair a informa
// outra forma de fazer essa mesma questão e 

{
const saldo = 10
const unidade = (saldo === 1 ? "real" : "reais");
console.log(`voce tem saldo de ${saldo} ${unidade}` );
}
// ou pode ser dessa forma tambem


{const saldo = 10

if (saldo === 1 ){
    unidade = "real";
}else{
    unidade = "reais";
}
console.log(`seu saldo e de ${saldo} ${unidade}`);
}
