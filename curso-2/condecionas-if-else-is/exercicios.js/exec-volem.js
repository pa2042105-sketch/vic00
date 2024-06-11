const alturaCandidato = 1.96;
 
if (alturaCandidato)
   if (alturaCandidato <= 1.79)//{
        console.log("altura negada");
    //}else{
        //console.log("altura aprovada");
    //}
else if (alturaCandidato >=1.80 && alturaCandidato <=1.85){
    console.log("posição líbero liberada");
}else if (alturaCandidato >= 1.86 && alturaCandidato <=1.95){
    console.log("posição ponteiro liberada ");
}else if (alturaCandidato >=1.96 && alturaCandidato <=2.05){
    console.log("oposto liberada");
}else if(alturaCandidato <=2.05){
    console.log("central liberada");
}
