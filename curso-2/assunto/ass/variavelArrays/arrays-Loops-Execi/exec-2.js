// carrocel de imagem , cada imagem e um intem de uma arrays a cada clique ou para direita ou para equerda ela anda uma casa ou para esquerda ou para direita 

const imagem =[1,2,3,4,5,6]
let posiçao = [];



let clik = [">",">",">",">",">",">",]
 
for (let x of clik) {
    if (x === ">"){
      posiçao++
  }else if (x === "<"){   
          posiçao--
      }
      
      if ( posiçao > 6){
          posiçao = 0
    }else if ( posiçao < 0){
          posiçao = 6
    } 
          
    }



console.log(posiçao)



const carrossel = [1,2,3,4,5,6,]
let cliks = [">",">",">",">",">",">",">",">",">",">",">",">",">",">",">",">",">",">",">",">"]

let  indici = 0;


let posiçao = cliks[0]
for (let clik = 0; clik < cliks.length ; clik ++){
       if(posiçao === ">" ){  
         
         indici ++
     }else if (posiçao === "<"){
        
            indici --
  }
        
    if(indici > 6 ){
         indici = 0
    }
        if(indici < 0 ){
            indici = 6
        }

}
