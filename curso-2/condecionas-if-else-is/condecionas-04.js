const temIngresso = true
const censura = 18
const idade = 08
const estaComOsPais = true;

if (temIngresso) {
    if (idade >= censura || estaComOsPais) {
        console.log("pode entra");
    }else{
         console.log("barado por idade");
    }
}else{ 
    console.log("barrado por ingreço"); 
} 
