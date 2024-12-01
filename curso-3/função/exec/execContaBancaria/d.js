const contaBanco = {
    nome:"maria",
    saldo: 0,
    historico : [],
    deposita : function(valor){
        this.saldo += valor
        this.historico[this.historico.length] += {
            tipo: "deposito",
            valor: valor
        }

        console.log(`deposito de ${(valor/100).toFixed(2)} depositado para a cliente${this.nome}`)
    },
    saque: function(valor){
         if( valor > this.saldo){
            console.log(`saldo insuficiente`)
         }else{
            this.saldo = this.saldo - valor
            this.historico[this.historico.length] +=  {
                tipo:"saque",
                valor: valor
            } 
         }
         console.log(`saque de ${(valor/100).toFixed(2)} resta ${(this.saldo/100).toFixed(2)} conta de ${this.nome}`)
    }
     
 }


contaBanco.deposita(30000)
contaBanco.saque(20000)