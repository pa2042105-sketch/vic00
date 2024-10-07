const texto = ['a', 'f', 'd', 't', 'e', 'E' ]; // texto
let quantidade = 0; // variavl quando 1 letra for achada e contado 1 "um" dentro de quantidade



 for( let letra of texto) { // codigo aqui letra foi atrbuido a texto
        if(letra==="e" || letra === "E"){ //  se letra e igual a e ou   E
         quantidade ++ ;   // acrecentando 1 a quantdae lembrando que o codigo vai subir de novo para conferir se ainda tem letra e 
    
        
        
    }
        
    
}
if (quantidade === 0){
    console.log("não tem letra e ");
}else if (quantidade === 1 ){ 
console.log(`tem uma ${quantidade} letra`);
}else{
    console.log(`tem ${quantidade} letras`);
}  // o execicio foi pra achar a letra e ou E e imprimir as messagem 