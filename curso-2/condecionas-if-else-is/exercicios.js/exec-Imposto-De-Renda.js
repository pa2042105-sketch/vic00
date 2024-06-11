const doençasGraves = false
const aposentado = false
const valorAoAno = 30.00000

if (valorAoAno){
    if (doençasGraves === true){
    console.log("ISENTO POR DOENÇAS");
    }else if ( aposentado === true ){
        console.log("LEAO,JA TA DIFICIO SEM VOCÊ");
    }else if (valorAoAno <=29.99999){
        console.log("ISENTO POR VALOR MAXIMO NÃO ATINGINDO");
    }else{
        console.log("pega leao");
    }

console.log("Aguia");
}

