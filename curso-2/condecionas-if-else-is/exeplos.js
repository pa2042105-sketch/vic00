const temIngresso = true;
const censura = 16
const idade = 28

// ter ingresso e ter idade = 16 ou maior

if (temIngresso === true) {
    if (idade >= censura ) {
        console.log("pode entrar");
} else {        
    console.log("acesso negado por censura");
   }
} else {
 console.log("acesso negado por ingresso");
}