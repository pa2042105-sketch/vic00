const pessoas = [
    {
        nome:"lucas",
        pet:["lulu","caninha"] 

    },
    {
        nome:"vitor",
        pet:["apolo"] 

    },
    {
        nome:"robsom",
        pet:[] 

    },
    {
        nome:"diego",
        pet:[] 

    },
    {
        nome:"airam",
        pet:["lua","piriquito","pppp"] 

    }

]

for (let pessoa of pessoas ){
    const {nome,pet} = pessoa 
    if(pet.length > 0){
      if(pet.length > 1){
        console.log(`sou ${nome} e tenho ${pet.length} pets`)
      }else{
        console.log(`sou ${nome} e ${pet.length} pet`)
      }
    }else{
        console.log(`sou ${nome} e não tenho pet `)
    }
}

 