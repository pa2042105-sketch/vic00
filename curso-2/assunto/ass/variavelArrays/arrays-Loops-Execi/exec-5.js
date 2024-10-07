const nomes = [,"!","v","@","i","#","t","$","o","¨","r"]

let caracteristica = "";
for (let nome of nomes ){
    if( nome === "!" ||nome === "@" ||nome === "#" ||nome === "$" ||nome === "¨" ){
        //esse inativo
    }else{
        caracteristica = caracteristica + nome 
    }
}

console.log(caracteristica)