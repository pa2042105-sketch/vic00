const carros = ["Mercedes-Benz","BMW","Audi","Lexus","fusca","chevet","Porsche"]

function carro1(carro,numero){
    let marca3 = carro.slice(numero,numero + 3) .join(", ")
    console.log(marca3)

}

carro1(carros,4)