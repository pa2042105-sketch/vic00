const preços = [55,20,40,62,55,55]

let maior = preços[0]
let soma = 0;
for (let preço of preços ){
   soma = soma + preço

if ( preço < maior){
    maior = preço
}

}

if ( preços  >= 5){
    console.log(soma - maior)

}else {
    console.log(soma)
}



