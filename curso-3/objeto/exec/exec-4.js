let cliente = {
   
    nomeDoCliente:"airam",
    idadeDoCliente:47,
    produtosCosumidos:[
        {
            produto:"almoço",
            peso:1000,
            valorTotal:2500
           
        },
        {
            
            produto:"bebida",
            quantidade:1,
            valorTotal:500
            
        },
        {
            
            produtos:"sobrimesa",
            peso:200,
            valorTotal:2000
        }
    ] 

  }


console.log(cliente.nomeDoCliente)
console.log(cliente.idadeDoCliente)
cliente.idadeDoCliente = 40
console.log(cliente.idadeDoCliente)
console.log(cliente.produtosCosumidos[0].produto)
console.log(cliente.produtosCosumidos[2].valorTotal)