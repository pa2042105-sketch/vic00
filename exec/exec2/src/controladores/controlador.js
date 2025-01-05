const {listarPokemons,detalharPokemon} = require('utils-playground')

const pokemons = async (req,res) =>{
    const N = req.params.id

    const lista = await listarPokemons(N ?? 1) // numero da pagina 
    return res.json(lista)
}

const pokemon = async (req,res) =>{
const idOuParams = req.params.id
const detalhando = await detalharPokemon(idOuParams) // consigo acessar o detalhe de um pacote tento pelo idquanto pelo nome
return res.json(detalhando)

}

module.exports = {
    pokemons,
    pokemon
}
