// para juntar varias arrys m uma unica array usando função callback

const numeros =  [ [ 1,2,3], [4,5,6], [7,8,9],  [10] ]

const juntando = (numeros)=>{
    const resultado = numeros.reduce((acumulador,elementoAtual,indice,arrays)=>{
         acumulador = [...acumulador , ...elementoAtual] // para juntar os arraay em um so e so colocar o acumulador uma array vazia  
          return acumulador
        } , [])  // lmbrando que para dar uma valor ao acumulador tem que ser entre as chaves e o parentese  
console.log(resultado)
}

juntando(numeros)