const usuarios =[
    {
        nome:"joão",
        idade:10
    }, 
    {
        nome:"lucas",
        idade:20
    },
    {
        nome:"jean",
        idade:14
    },
    {
        nome:"luan",
        idade:15
    },
    {
        nome:"caiu",
        idade:22
    }
]

const maior_idade = []
const menor_idade=[]

// for(let usuario of usuarios){
   // if(usuario.idade > 17){
 //     maior_idade.push(usuario)  essaforma apredi com o primeiro professor
//   }else{
 //       menor_idade.push(usuario)
 //  }
//}

const maioridade = []
let indici_menor = 0;
const menoridade = []
let indici_maior = 0;

for (const usuario of usuarios){
    if(usuario.idade > 17){
        maioridade[indici_maior] = usuario
        indici_maior++                             // essa forma o segundo professor ensinou!
    }else{
        menoridade[indici_menor] = usuario
        indici_menor++
    }
}

console.log(menoridade)
console.log(maioridade)

// obridado deus!