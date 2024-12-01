const contaBanco = {
    nome:"maria",
    saldo: 0,
    historico : [],
    deposita : function(valor){
        this.saldo += valor
        this.historico[this.historico.length] = {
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
            this.historico[this.historico.length] =  {
                tipo:"saque",
                valor: valor
            } 
         }
         console.log(`saque de ${(valor/100).toFixed(2)} resta ${(this.saldo/100).toFixed(2)} conta de ${this.nome}`)
    },
    extrato: function(){
        console.log(`o valo em conta ${(this.saldo/100).toFixed(2)} conta de ${this.nome}`)
        console.log(`historico:`)
         for (const x of this.historico){
            console.log(`trasação ${x.tipo} no valor ${x.valor}`)
         } 
    }
     
 }


contaBanco.deposita(30000)
contaBanco.saque(20000)
contaBanco.extrato()