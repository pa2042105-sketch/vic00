// encontrando o maior numero de uma arrays

const numeros = [3,4,1,8,11,7,5]

// pecorre a arrays
// ir verivicando se o maior e o anterior a ele e se for subistituindo cada um dele
// se for substitui e se tiver outro maior subistitui o que subistituio
// repeti

let maiorAterAgora = numeros[0]  //cria uma variavel e informar a ela que ela vai começar pelo primeiro numero no caso dessa 0
for (let numero of numeros){ // pecorre a arrays
   if (numero > maiorAterAgora){ // ele vai se pergunta um por um se o aterior e maior e fica quem tiver o valor maior 
       maiorAterAgora = numero; // 
   }
}
console.log(maiorAterAgora); // resultado do numero maior 