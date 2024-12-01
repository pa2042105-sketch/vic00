// replace retira uma part do texto e encaixa outra 

const texto = "eu amo a cubos academy , eu amo muito"
// lembrando que ele pecorre o texto de frnte para tes então o primeiro amo que vai ser modificado
const textoModificado = texto.replace("amo", "adoro")
// tem que guarda o novo texto modificado dentro de uma nova variavel pq o texto e criado uma copia e o verdadeiro fica intaquito
console.log(textoModificado)
// exec1: 

const texto1 = 97.50

const numeroString = String(texto1) //trasformando um numero nammber em string 
const modificaçãoDePonto = numeroString.replace("." , ",")
console.log(modificaçãoDePonto)

// exec2: minha forma 

const numero = "1,200,100,00"
let numeroModificado = ""
for ( let x of numero){
    
    numeroModificado += x.replace("," , ".")
}
console.log(numeroModificado)
//exec forma do professor

let numero2 = "1,200,100,00"

while(numero2 !==  numero2.replace(",", ".") ){ // dentro do lup quando numero2 for diferente numero2.replace(",", ".") ele finalisa o lup
    numero2 = numero2.replace(",", ".")
}

console.log(numero2)

// esse mesmo programa dentro de uma função

function modificando(numero , text ,newtext){
    while(numero !==  numero.replace( text , newtext) ){ // dentro do lup quando numero2 for diferente numero2.replace(",", ".") ele finalisa o lup
        numero = numero.replace(text, newtext)
    }
    return numero
}

let numero3 = "1,200,100,00"

let numero4 = modificando(numero3,",",".")
console.log(numero4)

// o lup que eu fis dentro da função

function modificando1 (numero , text, newtext){
    
    let numeroModificado = ""
    for ( let x of numero){
        
        numeroModificado += x.replace(text , newtext )
    }
    return numeroModificado
}

let numero5 = "1,200,100,00"

let numero6 = modificando1(numero5,",",".")

console.log(numero6)


