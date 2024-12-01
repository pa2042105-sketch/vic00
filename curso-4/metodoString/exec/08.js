
const email1 = "airamlima82@gmail.com"
//function email(email){
  //  let boleano = email.includes("@")   
 //   let posição = email.indexOf("@")
  //  let posiçãoDoPonto = posição + 6;
  //  if (boleano === true){
   //    if (email.slice(0,1) !== "." && email.slice(-1 ) !== "."){
   //     if( email.indexOf("." , posição) === posiçãoDoPonto  ){
    //       console.log(`email valido`)
    //    }else{
    //        console.log(`siga o exemplo @gmail.com`)
      //  }
  //  }else{
    //    console.log(`retire o "." do inicio ou do final do email `)
   // }
   // }else{ 
   //     console.log(`siga o exemplo "@gmail.com"`)
   // }

//}

// esse exeplo de sima foi oque eu fiz 

function email(email){
    let emailPermitido = true

    if (email.indexOf("@") < 0){// não existe @
       emailPermitido = false
    }else if(email.indexOf(".") < 0){ // se . for menor que 0 e pq ele não existe 
       emailPermitido = false
    }else if(email.indexOf(".") === 0){ // se a posição de . for igual a 0 e pq ele esta a primeira posição e como os requisito proibe o mesmo
       emailPermitido = false
    }else if(email.lastIndexOf(".") === email.length -1 ){ // se posiçãod e ponto for igual a a quantidade de caracteristica do email -1 pq 
       emailPermitido = false
       
    }
    console.log(emailPermitido)
}
email(email1)
console.log(email1.lastIndexOf("."))