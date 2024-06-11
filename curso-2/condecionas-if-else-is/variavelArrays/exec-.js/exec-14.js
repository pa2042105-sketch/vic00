const arraysA = [5,32,3,44,1]
const arraysB = [57,4,21,2,13] // comparando um arrays com o outro 

for (let i = 0 ; i < arraysA.length; i++){
    if(arraysA[i] < arraysB[i] ){
console.log(arraysA[i]);
    }else{
        console.log(arraysB[i])
    }
    
}