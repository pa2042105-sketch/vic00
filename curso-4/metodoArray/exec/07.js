//const filaDePacientes=["vitor","lima","santos","airan","jose","junhinho","diego"]
//const filaMarcada = []
//let agendado = true
//let nome = "vitor"
//function atendimento(fila,tipo,nome){

  //  for (let x= 0; x < fila.length;x++){
  //      let posição = fila[x]
  //      if (posição === nome && x === 0 ){
  //           if(tipo === true){
  //              filaMarcada.push(fila.shift())
  //              console.log(filaMarcada.join(", "))
  //           }else{
  //              fila.shift()
 //            }
 //           }
 //           }
            
  //  }


//atendimento(filaDePacientes,agendado,nome)
//console.log(filaDePacientes)
//nome = "lima"

//atendimento(filaDePacientes,agendado,nome)
//nome = "santos"
//agendado = false
//atendimento(filaDePacientes,agendado,nome)

//console.log(filaDePacientes)
//console.log(filaMarcada)

const filaDePacientes=["vitor","lima","santos","airan","jose","junhinho","diego"]
const filaMarcada = []

function agendar(fila,nome){
    for (let x= 0; x < fila.length;x++){
              let posição = fila[x]
              if (posição === nome && x === 0 ){
                filaMarcada.push(fila.shift())
            }
    }
    }

    agendar(filaDePacientes,"vitor")

    console.log(filaDePacientes)
    console.log(filaMarcada)

    function atender(fila,nome){
        for (let x= 0; x < fila.length;x++){
                  let posição = fila[x]
                  if (posição === nome && x === 0 ){
                    fila.shift()
                }
        }
        }
    
        atender(filaDePacientes,"lima")
    
        console.log(filaDePacientes)
    

