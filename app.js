const botonNumeros = document.getElementsByName('data-number');
const botonOpera =  document.getElementsByName('data-opera');
const botonIgual = document.getElementsByName('data-igual')[0];
const botonDelete = document.getElementsByName('data-delete')[0];
const botonBorrarUno = document.getElementById("borrarUno");
const botonSigno = document.getElementById("signo");
const botonRaiz = document.getElementById("raiz");
const botonPotencia = document.getElementById('potencia');
const historial = document.getElementById("historial");

let result = document.getElementById('result')
let listaHistorial = [];
let opeActual = '';
let opeAnterior = '';
let operacion = undefined;

botonNumeros.forEach(function(boton){
    boton.addEventListener('click', function(){
       agregarNumero(boton.innerText);
     })
 });

botonOpera.forEach(function(boton){
    boton.addEventListener('click', function(){
        selectOperacion(boton.innerText);
    })
});

botonIgual.addEventListener('click', function (){
    calcular();
    actualizarDisplay();
});

botonDelete.addEventListener('click', function (){
    clear();
    actualizarDisplay();
});

botonBorrarUno.addEventListener('click', function (){
    opeActual = opeActual.toString().slice(0,-1);
    actualizarDisplay();
});

botonSigno.addEventListener('click', function (){
    if(opeActual === "")return;
    opeActual = (parseFloat(opeActual) * -1).toString();
    actualizarDisplay();
});

botonRaiz.addEventListener('click', function (){
    let numero = parseFloat(opeActual);
    if(isNaN(numero) || numero < 0)return;
    let resultado = Math.sqrt(numero);
    opeActual = resultado;
    actualizarDisplay();
    listaHistorial.push("√" + numero + " = " + resultado);
    mostrarHistorial();
});

botonPotencia.addEventListener('click', function (){
   if(opeActual === "")return;
   opeAnterior = opeActual;
   operacion = "^";
   opeActual = "";
});

function selectOperacion(op){
    if (opeActual === '')return;
    if (opeAnterior !== ''){
        calcular();
    
    }
    operacion = op.toString();
    opeAnterior = opeActual;
    opeActual = ''; 
}

function calcular(){
     let calculo;
    const anterior = parseFloat(opeAnterior);
    const actual = parseFloat(opeActual);
    if (isNaN (anterior) || isNaN(opeActual))return;
    switch(operacion){
        case '+':
            calculo = anterior + actual;
            break;
        case '-':
            calculo = anterior - actual;
            break;
        case '×':
            calculo = anterior * actual;
            operacion = "×"
            break;
        case '/':
            calculo = anterior / actual;
            break;
        case '%':
            calculo = anterior * actual / 100;
            break;
        case '^':
            calculo = Math.pow(anterior, actual);
            break;
        default:
            return;
    }
    let operacionCompleta = anterior + " " + operacion + " " + actual + " = " + calculo;
    console.log(operacionCompleta);
    listaHistorial.push(operacionCompleta);
    mostrarHistorial();

    opeActual = calculo;
    operacion = undefined;
    opeAnterior = '';
}
function agregarNumero(num){
    if(num === "." && opeActual.includes("."))return;
    opeActual = opeActual.toString() + num.toString();
    actualizarDisplay();
}
function clear(){
    opeActual = '';
    opeAnterior = '';
    operacion = undefined;
}
function actualizarDisplay(){
    result.value = opeActual;
}
function mostrarHistorial(){
    historial.innerHTML = "";
listaHistorial.slice(-10).forEach(function (op){
    let p = document.createElement("p");
    p.textContent = op;
    historial.appendChild(p);
    
});
historial.scrollTop = historial.scrollHeight;
}
clear();