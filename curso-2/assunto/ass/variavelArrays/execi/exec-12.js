// em um banco conseguimos ordenar a fila de dentro do banco e de fora , sendo que dentro so pode ficar 5 pessoas 

const filaDeDentro = ["joaquim" ]
const filaDeFora   = ["jose","felipe","fernada","carol", ]

//while(filaDeDentro.length  <5){ // ordenando que a fila de dentro so pode 5 pessoas
//const primeiroDeFora = filaDeFora.shift() // tirando da filaDeFora e colocando dentro da variavel primeiroDeFora
//if(primeiroDeFora === undefined){ // se não tiver niguem na fila de fora nao vai ser imprimido nd
//break
//}

//filaDeDentro.push(primeiroDeFora) // puchando para filaDeDentro a que foi para primeiro da fila
//}

// ou

for (x = 0; x < filaDeDentro.length;x++){
    const primeiroDeFora = (filaDeFora.anshift())
    if (filaDeDentro[x] < 5){
       filaDeDentro.push(primeiroDeDentro)
    }
}

console.log(filaDeFora);
console.log(filaDeDentro);
//sendo assim como a fila de dentro cabe 5 vai ser puchado um depois puchado mas outro
