const cliente = {
    
    nomeDoCliente:"airam",
    idadeDoCliente:47,
    produtosCosumidos:[
        {
            produto:"almoço",
            quantidade:1,
            valorTotal:2500
           
        },
        {
            
            produto:"bebida",
            quantidade:2,
            valorTotal:500
            
        },
        {
            
            produtos:"sobrimesa",
            quantidade:2,
            valorTotal:2000
        }
    ] 


}
let soma = 0;

for (let x of cliente.produtosCosumidos){
   soma += x.valorTotal * x.quantidade
 
}
const valorModificado = (soma / 100 ).toFixed(2)

console.log(`sr(a) ${cliente.nomeDoCliente} a suas compras fica no valor de R$${valorModificado}`)