// leticia vai compra a casa em um ano e vender em outro ano e deve vender com prejuiso , ela quer minimizar o prejuiso

const preços = [20,15,30,50,12]

let menorPrejuizo = 999999999999
for (let i = 0; i < preços.length;i++){
    for (let j = i + 1; j < preços.length; j
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        ++){
        const compra = preços[i]
        const venda = preços[j]
       const prejuizo = compra - venda

       if (prejuizo > 0){
           // realmente e prejuuizo 
            if (prejuizo < menorPrejuizo){
                menorPrejuizo = prejuizo
            }
        }

}

 }
 console.log(menorPrejuizo)
  

