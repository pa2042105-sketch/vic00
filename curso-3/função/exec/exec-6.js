

const carro = {  
    ligado : false,
   velocidade:0, 
   statusTexto:function(){
    if(this.ligado ){
        console.log(`${this.statuscarro()} e a velocidade e ${this.velocidade}`)
    }else{
        console.log(`${this.statuscarro()} e a velocidade e ${this.velocidade}`)
    }
},
   statuscarro:function(){
   return this.ligado  ? "o carro esta ligado" : "o carro esta desligado"
},
   partida_On: function(){      
    if(this.ligado ){
        console.log("o carro ja esta ligado")
    }else{
        this.ligado = true 
        this.statusTexto() 
    }
},
   partida_Off: function(){
        if(!this.ligado){
            console.log(`o carro ja esta deligado`)
        }else{
             if(this.velocidade === 0){
            this.ligado = false
            this.statusTexto()
        }else{
            console.log(`so pode desligar o carro em velocidade 0`)
        }
           
        }
    },
    acelera: function(){
    if (!this.ligado){
        this.velocidade += 10 
        this.ligado = true
        
    }else{
        this.velocidade += 10
    }
    this.statusTexto()
},
texto0:function(){
    if(this.velocidade === 0){
     return console.log(`quando o carro chega na velocidade 0 ele desligar so!`)
    
    }
},
funçãoDesacelerando:function(){
    if(this.velocidade === 0){
     return this.ligado = false
    
    }
},
desacelera: function(){
            if (!this.ligado){
                console.log(`não pode desacelera um carro desligado`)
            }else{
               this.velocidade -= 10
               this.funçãoDesacelerando()
               this.texto0()
             
            }
            this.statusTexto()
},
regra: function(){
if(this.velocidade < 0 ){
    this.velocidade = 0
}
}
}





//carro.partida_On()
//carro.partida_On()
//carro.partida_Off()
//carro.partida_On()
//carro.partida_On()
carro.acelera()
//carro.acelera()
carro.desacelera()
//carro.acelera()
//carro.desacelera()
//carro.desacelera()
//carro.partida_Off()
//carro.desacelera()
//carro.partida_Off()


// obrigadoooooooooooooooooooooo Deusssssssssssssssss 

