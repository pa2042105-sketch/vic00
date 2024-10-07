const patricia  = {nome: "patricia", carrinho:[]}
const carlos     = {nome: "carlos", carrinho:[]}
const renato     = {nome:"renato", carrinho:[]}
const jose       = {nome:"jose", carrinho:[]}
const roberto    = {nome:"roberto", carrinho:[]}


// produtos

const tv ={nome: "tv sansung 4k" , valorEmCentavos:129900}
const notbook ={nome: "notbook dell", valorEmCentavos:399990}
const mause = {nome:"mause mk master 3" , valorEmCentavos:23000}
const teclado = {nome:"teclado keychron kb", valorEmCentacovos:49900 }
const cabousb ={nome:"cabo USB 2 metros", valorEmCentavos: 1990}
const carregador={nome:"carregador portatil" ,valorEmCentavos: 4990}
const webcam     = {nome:"webcam c920s", valormCentacos:8000}
const monitor = {nome: "monitor LG 29 FHD", valorEmCentavos:129900}

//(1)adicione uma tv , 2 cabos usb e uma webcam parajose 
//(2) adicione dois notbook para carlos
//(3) um teclado dois cabos USB um carregador um mause e um monitor para patricia
//(4) adicione cinco webcams para renato
//(5) adicione um webcam dois cabos usb e ummonitor para roberto
 
   jose.carrinho = [
    {
        item:tv,
        quantidade:1
    },
    {
        item:cabousb,
        quantidade:2
    },
    {
        item : webcam,
        quantidade:1
    }

    
    
  
]   
console.log(jose)

carlos.carrinho=[
    {
        item:notbook,
        quantidade:2
    }
    
]
console.log(carlos)

//(3) um teclado dois cabos USB um carregador um mause e um monitor para patricia
patricia.carrinho=[
    {
        item:teclado,
        quantidade:2
    },
    {
        item : carregador,
        quantidade:1
    },
    {
        item : mause ,
        quantidade : 1
    },
    {
        item : monitor,
        quantidade:1
    }
]
console.log(patricia)
//(4) adicione cinco webcams para renato

renato.carrinho=[
    {
        item:webcam,
        quantidade:5
    }
]
console.log(renato)
//(5) adicione um webcam dois cabos usb e ummonitor para roberto

roberto.carrinho=[
    {
        item:webcam,
        quantidade:1
    },
    {
        item:cabousb,
        quantidade:2
    },
    {
        item:monitor, 
        quantidade:1
    }
]
console.log(roberto)
