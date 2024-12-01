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
     
 }


contaBanco.deposita(30000)
