const senha = (req,res,next)=>{
const {senha} = req.query

if (!senha){
    return res.status(400).json('campo de senha obrigatorio')

}


if(senha !== "aulas123"){
    return res.status(401).json('senha não existe! informe a senha correta. ')
}

next()

}

module.exports = {
    senha
}
