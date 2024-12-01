const grupo = ["vitor","santos","lima","lucas","gabriel","gg","ff","5","5","5","5","5","5","5"]

//let grupo1 = Math.floor(grupo.length / 100 * 50)
//let grupo2 = Math.ceil(grupo.length / 100 * 50)
//console.log(grupo1,grupo2)  

//let grupoA = grupo.slice(0,grupo1).join(", ")
//let grupoB = grupo.slice(grupo1,grupo.length).join(", ")

//console.log(grupoA)
//console.log("quantidade = " ,grupo1)
//console.log("")
//console.log(grupoB)
//console.log("quantidade =",grupo2)

// esse em sima separei 50% para um lado e 50% para o outro lado 

//let grupoA = ""
//let grupoB= ""
//let grupoC = ""
//let grupoD = ""

//let quantidadeA = 0; 
  //  let quantidadeB = 0; 
  //  let quantidadeC = 0; 
  //  let quantidadeD = 0; 
//for (let x = 0; x < grupo.length; x ++ ){

  //  if(x < 4 ){
  //         quantidadeA ++
  //  }else if(x > 3 && x < 8 ){
 //       quantidadeB ++
 //}else if(x > 7 && x < 12  ){
 //       quantidadeC ++
//}else if(x > 11 && x < 16 ){
//        quantidadeD ++
//}

   //     grupoA = grupo.slice(0,4).join(", ")
   //     grupoB = grupo.slice(4,8).join(", ")
   //     grupoC = grupo.slice(8,12).join(", ")
   //     grupoD = grupo.slice(12,16).join(", ")
        
    
//}
//console.log(grupoA)
//console.log(quantidadeA)
//console.log(grupoB)
//console.log(quantidadeB)
//console.log(grupoC)
//console.log(quantidadeC)
//console.log(grupoD)
//console.log(quantidadeD)

// esse ai em sima separei em grupos de 4 e informei quantos participante estava em cada grupo 

// esse abaixo e uma resolução do professor NOVIDADE 

const grupos = ["vitor","juninho","jose","diego","airam","5","5","5","5"]

function grupos1(grupo,quantidade){
let quantidadesGrupos = 1 // foi criado para indetificar o numero 

for (x = 0; x < grupo.length ; x += quantidade){ // se x começa com 0 ele vaiser acrecentado em a quantdade do grupo que desejo no caso ele vai pecorrer aqui em 4 em 4  
       let grupos2 = `grupos ${quantidadesGrupos} com ${ grupo.slice(x,x + quantidade).join(", ")}`// cada vez que entra no lup vai ser acrcentado 1 dentro de grupo 
       // ainda sobre a linha 65 : grupo.slice(x,x + quantidade).join(", ")} vai recorta primeiro do indece 0 que e x , ater  x + quantidade que e  4 como dntro do slice retira  em um indice antes do indice indicado vai ser do 0 ater o 3
       //ainda sobre a linha 65 : agora quantidadesGrupos foi acrecentado 1 ficando "grupo 2" , slice vai recortar x que e 4 ater x + quantidade que e 4 ater 4 + 4 = 8  
       // e assim sucecivamente 
       // top de linha 
        quantidadesGrupos++
        console.log(`${grupos2} `)
}



}

grupos1(grupos,4)
