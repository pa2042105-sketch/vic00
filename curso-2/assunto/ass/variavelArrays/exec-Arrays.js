const nomeDePais = ["brasil" , "frança" , "espanha" , "bolivia" , "uruguai"]
nomeDePais [nomeDePais.push("canada")] // colocando um elemento dentro da variavel arrays
console.log(`${nomeDePais}`);// acrecentando o ultimo pais

nomeDePais.pop("canada") // retirando o ultimo elemento da variavel arrays
console.log(`${nomeDePais}`);  // retirando o ultimo pais

nomeDePais.unshift("canada")
console.log(`${nomeDePais}`); // acresentando o primeiro pais

nomeDePais.shift(`canada`)
console.log(`${nomeDePais}`);  // retirando o primeiro pais

const ultimo = nomeDePais[nomeDePais.length-1];
console.log(ultimo);   // imprimindo o ultimo pais da arrays

console.log(nomeDePais[1]) ; // imprimindo o segundo pais do arrays

console.log(nomeDePais[2]); // imprimindo o 3 pais do arrays