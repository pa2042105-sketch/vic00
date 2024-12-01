totalDeItem:function(){
    let totalDeItem = 0;
for (let x = 0; x < this.produtos.length;x++){
    totalDeItem += this.produtos[x].qtd
    return totalDeItem
}     
console.log(`total de item ${totalDeItem}`)