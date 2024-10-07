const disparos = [0,10,50,80,30,80,80]


acerto =0;
for (let disparo of disparos ){
   if (disparo > 70){
       acerto ++
        }
       
           
}

if (acerto >= 3 ){
    console.log("ganhou")
}else if (acerto <3){
console.log("errou")

}
console.log(acerto)



   
