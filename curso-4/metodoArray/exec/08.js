const pets = [
    {
        dono:"vitor",
        pet : "toto"
    },
    {
        dono:"juninho",
        pet : "aguia"
    },
    {
        dono:"jose",
        pet : "mainha"
    },
    {
        dono:"airam",
        pet : "rainha"
    },  
    {
        dono:"diego",
        pet : "elementox"
    }

]

//function encontrandoDono(pets,pet1){

  //  for (let x of pets){
    //    if (x.pet === pet1 ){
    //        console.log(x.dono)
    //    }
   // }

//}

//encontrandoDono(pets,"rainha")

function encontrandoDono(pets,pet1){
    let encontrou;
    for (let x of pets){
        
        if (x.pet.includes(pet1) ){
            encontrou = x
        }
    }
    if(encontrou){
        console.log(`encontrou o pet ${pet1} a dona e ${encontrou.dono}`)
    }else{
        console.log(`infelizmente n encontrou o pet`)
    }

}

encontrandoDono(pets,"rainha")




