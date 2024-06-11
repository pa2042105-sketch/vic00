const original = [1,2,3,4,5,6,7,8,9,10]
let impar = []
let par   = []

for (let numero of original){
let i = numero % 2
if(i === 0){
  par.push(numero)
}else{
  impar.push(numero)
}
}
console.log(par)
console.log(impar)