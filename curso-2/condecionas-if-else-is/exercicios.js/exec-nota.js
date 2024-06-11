{const nota = 10

if(nota <4){
    console.log("nota E");
}else if (nota >=4 && nota <=5.9){
    console.log("nota D");
}else if (nota >=6 && nota <=7.9){
    console.log("nota C");
}else if (nota >=8 && nota <=8.9){
    console.log("nota B");
}else if (nota >=9 && nota <=10){
    console.log("nota A");
}else{
    console.log("nota não existe");
} }

// ou dessa outra forma 

const nota =  10

let conceito = ""

if (nota <4){
conceito = "E"
} else if (nota >6){
    conceito = "D"
}else if (nota >8){
    conceito ="C"
}else if (nota >9){
    conceito = "B"
}else{ // não precisa identificar com if pois depois do >9 so o <9 e >10
    conceito = "A" // ficando a nota A
}
console.log(`O ESTUDANTE OBTEVE A NOTA ${conceito}`);