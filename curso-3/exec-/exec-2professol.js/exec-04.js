


const usuarios = [
    {
        nome: 'joao',
        idade:'25',
        
    },
    {
        nome: 'lucas',
        idade:'18',
        
        
    },
    {
        nome: 'antonio',
        idade:'32',
        
    },
    {
        nome: 'jean',
        idade:'16'
        
    },
    {
        nome: 'fabio',
        idade:'14'
        
    }
  
]




for (let usuario of usuarios){
    if(usuario.idade < 18){
        usuario.menor_idade = false
    }else{
        usuario.maior_idade= true
    }
}
console.log(usuarios) // separandodentro de obijeto quem e maior de idade e quem e menor de idade
