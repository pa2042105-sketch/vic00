function soma (y,z){
    let x = 3           // se a variavel for criada fora do escopo da function eu consigo assesar mas tudo que tiver dentro não cosigo assesar fora!
    return y+z+x
    
 
}

console.log(soma(5,3))