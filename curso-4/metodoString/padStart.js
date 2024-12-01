//padStart serve para acrecentar caraqueteristica dentro de um string ater compretar a quantidade de algarismo que voce pedio 

const ultimos4dig ="2345"

const numCartao = ultimos4dig.padStart(19, "**** ")// 19 e a quantidade de algarismo e "" e  que quer ser acrecentado 


function imprimirData(dia,mes,ano){
const diaFormatado = String(dia).padStart(2,"0") // transformei dia number em um string e passei o padStart pq ele so fuciona m string
const mesFormatado = `${mes}`.padStart(2,"0")


console.log(`${diaFormatado}/${mesFormatado}/${ano}`)
}

imprimirData(1,1,202)
