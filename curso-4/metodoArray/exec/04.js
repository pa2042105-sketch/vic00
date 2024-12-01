const frutas = [ "maça", "melão","banana","uva"]

let foco = frutas.reverse().join()

frutas.splice(0,1,)
frutas.splice(-1,1,"pera")
console.log(foco)