
const patricia = {nome:"patricia", carrinho:[]}
const carlos = {nome:"carlos", carrinho:[]}
const renato = {nome:"renato", carrinho:[]}
const jose = {nome:"jose", carrinho:[]}
const roberto= {nome:"roberto", carrinho:[]}

// produtos

const tv = {nome: "tv", valorEmCntavos: 129900 }
const notbook = {nome: "notbook" , valorEmCntavos:399900 }
const mause = {nome: "mause" ,valorEmCntavos: 23000 }
const teclado = {nome: "teclado" ,valorEmCntavos:50000 }
const caboUsb = {nome: "caboUsb" ,valorEmCntavos:1990 }
const carregador = {nome: "carregador" ,valorEmCntavos:4590 }
const webcam = {nome: "webcam" ,valorEmCntavos: 80000 }
const monitor = {nome: "monitor" ,valorEmCntavos:129900 }

    jose.carrinho=[
        {
          tv,
          quantidade:1
        },
        {
            caboUsb,
            quantidade:2
        },
        {
          webcam,
          quantidade:1
        }
    ]

    carlos.carrinho=[
        {
            notbook,
            quantidade:2
        }
    ]

    patricia.carrinho=[
        {
          teclado,
          quantidade:1
        },
        {
            caboUsb,
            quantidade:2
        },
        {
            carregador,
            quantidade:1
        },
        {
            mause,
            quantidade:1
        },
        {
            monitor,
            quantidade:1
        }
    ]

    renato.carrinho=[
        {
            webcam,
            quantidade:5
        }
    ]

    roberto,carrinho=[
        {
            webcam,
            quantidade:1
        },
        {
            caboUsb,
            quantidade:2
        },
        {
            monitor,
            qunatidade:1
        }
    ]
    console.log(jose)
    console.log(patricia)
    console.log(carlos)
    console.log(renato)
    console.log(roberto)

