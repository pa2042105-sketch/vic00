// promoçao de um supermecado a cada 5 intens levado o item de menor valor saira grates 

const promoçao = [20,30,40,5]

let menor = promoçao[0];
let soma = 0;
for (let x of promoçao){
soma = soma + x

if(x < menor){
    menor = x
    
}
}



    if( promoçao.length  >= 5){
    console.log(soma - menor)
}else{
    console.log(soma)

}




