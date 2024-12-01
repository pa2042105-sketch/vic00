const numeros = [1,50,30,60,2,34,100,25]

console.log(numeros.sort()) // so o metodo aplicado ele organisa ma em base a o primeiro indice de um numero exemplo e que se tiver 1 e 100 ele vai ficar um do lado do outro pq tem uma ordenação aparte do primeiro indice 
const organizando = (numero)=>{
    const resultado =numero.sort((a,b)=>{ // para que ele ordene de forma crecente tem que passar por essas tres condição 
      if( a < b){
        return -1; // "a" vai ser comparado a "b" e consequentimente se dentro do if "a" < do que "b" ela fica em uma posição primeira acontecendo para toda a array indo cada um para seu lugar tependendo do valor em ordem
       }

       if(a > b){
        return 1; // se "a" for maior do que "b" devolvo um numero positivo (1) logo "b" vai para uma posição abaixo do quer  "a" pq a e maior e assim sussecivamente organisando cada um dos number de uma array   
       }

       return 0; // se "a" não for nem maior nem menor do que "b" isso significa que eles são igual e eu retornando 0 ele ira fica um ao lado do outro !
    })
console.log(resultado)
    
}

const organizando1 = (numero)=>{
    const resultado =numero.sort((a,b)=>{ // para que ele ordene de forma decrecente tem que passar por essas tres condição -1 vai para quando a > b e 1 vai para quando a < b invertndo as condição
      if( a > b){
        return -1; // "a" vai ser comparado a "b" e consequentimente se dentro do if "a" < do que "b" ela fica em uma posição primeira acontecendo para toda a array indo cada um para seu lugar tependendo do valor em ordem
       }

       if(a < b){
        return 1; // se "a" for maior do que "b" devolvo um numero positivo (1) logo "b" vai para uma posição abaixo do quer  "a" pq a e maior e assim sussecivamente organisando cada um dos number de uma array   
       }

       return 0; // se "a" não for nem maior nem menor do que "b" isso significa que eles são igual e eu retornando 0 ele ira fica um ao lado do outro !
    })

    console.log(resultado)
}

organizando(numeros)
organizando1(numeros)

// resolução 

const resolução = (numero)=>{
    const resultado =numero.sort((a,b)=>{ // essa e uma resolução forma e uma foma crecente
        return a - b; // se o resultado de a for menor que o resultado de b vai devolver um numero negativo levando a para uma posção abaixo de b e fazndo isso sucessivamente 
       })

    console.log(resultado)
}
resolução(numeros)
const resolução1 = (numero)=>{
    const resultado =numero.sort((a,b)=>{ // essa e uma resolução forma e uma foma dcrecente
        return b - a; // se o resultado de "a" for maior que o resultado de "b" vai devolver um numero positivo levando "a" para uma posição abaixo de "b" e fazendo isso sucessivamente 
       })

    console.log(resultado)
}
resolução1(numeros)