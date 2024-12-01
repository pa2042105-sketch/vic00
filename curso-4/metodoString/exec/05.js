


   
   let indentificador = "123"
   let nome = "jose silva costa"
   let email = "       ultimomomentoparanos@gmail.com"
  indentificador = indentificador.padStart(6,"0")
  //let array = nome.split(` `)
  let nomeModificado = ""

  //for(let x = 0; x < array.length; x ++){
  
    //if (x >= 0){
      //nomeModificado  += ` ${array[x].slice(0,1).toUpperCase()}` + `${array[x].slice(1)}`

      //}
//}

for (let x of nome.split(` `)){ // da para forma um stringue em uma array dentro do for

   nomeModificado  += ` ${x.slice(0,1).toUpperCase()}` + `${x.slice(1)}`
}

  
 
console.log(email.trim())
console.log(nomeModificado)
console.log(indentificador)


