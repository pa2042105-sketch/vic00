const numeroCartao = "1111000022223333"

let P = numeroCartao.slice(0,4)
let u = numeroCartao.slice(12)


let cartao = P + u.padStart(12,"*")

console.log(cartao)

