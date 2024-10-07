const letras = ["aula"]


let primeiraLetra = "a";
let segundaLetra = "v" ;


let nemUmaPalavra = false; 

for(let letra of letras){
    

    if (primeiraLetra === letra[0] && segundaLetra === letra[0]){
         nemUmaPalavra = true; 
        console.log(letra)
       

    } 
    
}    
    if (!nemUmaPalavra){
        console.log("nem uma")
    }





