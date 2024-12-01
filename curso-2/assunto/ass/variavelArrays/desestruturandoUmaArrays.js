const arrays = [1,2,3,4,5,]

// const a = arrays[0] 
//const b = arrays[1]  desestruturando uma arrays 

//uma forma mas simpres de desestruturar
//const [a,b]= arrays

//PODENDO FAZER TAMBEM 
 const [a,b, ...resto ] = arrays
console.log(a,b, resto )