// função tradicional
function funçaoOla() {
    console.log("ola") // aqui dentro fica o codigo que vai ser execultado, so estou indentificando o codigo, informando qual codigo que vou execulta para não precisar ficar escrevendo o codigo toda hora

}
// são dois modelos de função ! modelo tradicional o de sima que e o primeiro e modelo mas recente o debaixo , o segundo! 

funçaoOla() //aqui estou mandando ele execulta o codigo de cima 


// função mas recente !
const funçaoola = () => {
    console.log("ola") // aqui dentro fica o codigo que vai ser execultado, so estou indentificando o codigo, informando qual codigo que vou execulta para não precisar ficar escrevendo o codigo toda hora
}

//Obs:
// a função tradicional pode ativar a chave para ativaro codigo tanto antes da função quanto depois da função !
// já a função mas recente so pode ativar a chave para rodar o codigo depois da função ! se colocar antes não vai roda o codigo !
//por curiosidade essa foma n fuciona pq na função tradicional o propio .js ele leva a funçao ao topo mesmo ela estando por ultimo e roda em todo o programa !
// isso que acontece se chama hoisting!