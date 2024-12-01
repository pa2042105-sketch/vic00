const usuarios =[
    {
        nome:"lucas",
        idade:18
    },
    {
        nome:"joão",
        idade:15
    },
    {   
       nome:"luiz",
       idade:14
    }
]

// ciando nova chave com if 

let buleano = false
for (let nome of usuarios){
    if(nome.idade > 17){ // ele pecorre a propiedade e dentro de let "nome" que cada um dos objetos da propiedade carro ele acrecenta a chave "maior_idade" guardando um buleano
         
       nome.maior_idade = true
    }else{
        nome.maior_idade = false
    }
}


console.log(usuarios)