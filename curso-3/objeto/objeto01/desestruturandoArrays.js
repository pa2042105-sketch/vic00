const numeros = [1,2,3,4,5]


const [a,b , ...resto ] = numeros // os elementos tem quem vim na frete e o reto por ultimo 

// const [a,...resto,b] dessa forma não fuciona ! 

console.log(a,b,resto)

// dessestruturando uma arrays da mesma forma que se desestrutura um objeto ! 