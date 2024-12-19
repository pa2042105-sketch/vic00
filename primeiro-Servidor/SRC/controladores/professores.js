const {professores} = require('../bancoDeDados')
const filtrando = (req,res)=>{
    const {nome} = req.query
    let resultado1 = professores
       
    if (nome){
    resultado1 = professores.filter((unidade)=>{
       
        return unidade.nome === nome
        
    })

    res.send(resultado1)
}

}

const selecao = (req,res) =>{
    const resultado = professores.find((professor)=>{
        return professor.id === req.params.id
    })

    res.send(resultado)
}

module.exports = {
filtrando,
selecao
   }