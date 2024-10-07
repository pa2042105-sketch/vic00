const letra = [ "m"]
const palavras = ["melancia","melao","maça","maça","mamao","laranja"]

let errado =0;
let certo = 0;
let letraEscolhida = ""
for ( let x of letra){
     letraEscolhida = x
}
 

for (let palavra of palavras){
 const palavra2 = palavra[0]
    if ( palavra2 === letraEscolhida){
        certo++
    }else{
        errado++
    } 
}

console.log(errado)
console.log(certo)