const partidas = [ "v","e","v","e"]

pontuaçao = 0;
for (let partida  of partidas){
    if (partida === "v"){
pontuaçao += 3
    } else if ( partida === "e"){
    pontuaçao ++
    }
}
console.log(pontuaçao)