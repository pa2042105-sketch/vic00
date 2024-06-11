const numeroDaSemana = 5

if (numeroDaSemana === 1){
console.log(" Segunda Feira");
}else if (numeroDaSemana === 2){
    console.log("Terça-Feira");
}else if (numeroDaSemana === 3){
    console.log("Quarta-Feira");
}else if (numeroDaSemana === 4){
    console.log("Quinta-Feira");
}else if (numeroDaSemana === 5){
    console.log("Sexta-Feira");
}else if (numeroDaSemana === 6){
        console.log("Sabado");
}else if (numeroDaSemana === 7){
        console.log("domingo");

}else { 
    if(numeroDaSemana <1 || numeroDaSemana >7){
        console.log("dia da semana não existente")
    }
}
