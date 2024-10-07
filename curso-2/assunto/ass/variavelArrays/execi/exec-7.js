const nomes = ['vitor' , 'alice', 'lucas', 'aline'] // como levar os nomes que começa co a para uma nova variavel
let novaA = []   // nova variavel

for (let nome of nomes){  // pecorrendo variavel 
   const item = nome[0]; // essa expreção e para nomes 0 e usado como exemplo que e para levar o nome todo e não so a letre e usado como uma representação do numero
// item foi atribuido a uma palafra
   
    if (item === 'a'|| item==='A'){ // as palavras que começa com a   
    novaA.push(nome); // vai ser puchado os nomes para variavel nova 
  
    }
}
console.log(novaA);// imprimindo 
