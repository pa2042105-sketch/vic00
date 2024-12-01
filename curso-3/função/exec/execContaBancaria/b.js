const contaBanco = {
    nome:"maria",
    saldo: 0,
    historico : [],
    deposita : function(valor){
        this.saldo += valor
        this.historico[this.historico[x].length] += {
            tipo: "deposito",
            valor: valor
        }

        console.log(``)
    }
    
 }


contaBanco.depositar(deposita)
contaBanco.imprimindoDetalhe()