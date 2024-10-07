const alunos = [
    {nome:"luca"},
    {nome:"vitor"},
    {nome:"joao"},
    {nome:"Cauan"},
    {nome:"joyse"},
    {nome:"juana"},
    {nome:"lucidalva"},
    {nome:"joyse"},
    {nome:"juse"},
    {nome:"luana"},
    {nome:"luila"}
]

for(let posiçao = 0; posiçao < alunos.length ; posiçao ++){
    if (alunos[posiçao].nome === "joao"){
        console.log(`galera corre la a posiçao de joao e ${posiçao + 1} `)
    }
}