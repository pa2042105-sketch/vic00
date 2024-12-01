//function cpf(cpf){
  //  let cpfString = String(cpf)
  //let texto = ""
  //let obrigação = 0;

  //let cpf1 =cpfString.slice(0,3)
  //let cpf2 = cpfString.slice(3,6)
  //let cpf3 = cpfString.slice(6,9)
  //let cpf4 = cpfString.slice(9,11)

  //texto = (`${cpf1}.${cpf2}.${cpf3}-${cpf4}`)
  
   // for (let x of cpfString){
     //   obrigação ++ 
       // }

//if(obrigação === 11){
  //  console.log(texto)

//}else{ 
  //  console.log("CPF invalido")
//}

//}
const cpf = "12312312377"
let texto = ""
   const cpf55 = (cpf) => {
     if ( cpf.length === 11){

  let cpfString = String(cpf)
  let cpf1 =cpfString.slice(0,3)
  let cpf2 = cpfString.slice(3,6)
  let cpf3 = cpfString.slice(6,9)
  let cpf4 = cpfString.slice(9,11)

  texto = (`${cpf1}.${cpf2}.${cpf3}-${cpf4}`)
  console.log(texto)
}else{
    console.log("cpf invalido")
}
   }

   cpf55(cpf)
    