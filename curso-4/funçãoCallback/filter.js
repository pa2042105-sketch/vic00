//filter ele vai criar uma nova array e imprementar aparte das condição qu foi ditada dentro da função callback

const numeros = [1,3,2,10,4,7,20,8,9]

const criandoArray = (numeros) =>{
     const novaArray =numeros.filter((criando)=>{
        return criando < 4
     })
     console.log(novaArray)
}

criandoArray(numeros)