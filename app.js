
const tamaño = 20;
const maximo = 5;
let intentos = 0;
let juegoTerminado = false;

const tesoroX = Math.floor(Math.random() * tamaño);
const tesoroY = Math.floor(Math.random() * tamaño);

const tableroElemento = document.getElementById('tablero');
const mensajeElemento = document.getElementById('mensaje');

for (let f = 0; f < tamaño; f++) {
    for (let c = 0; c < tamaño; c++) {
        const casilla = document.createElement('div');
        casilla.classList.add('casilla');
        casilla.dataset.fila = f;
        casilla.dataset.col = c;
        
        casilla.addEventListener('click', verificarIntento);
        tableroElemento.appendChild(casilla);
    }
}

function verificarIntento(e) {
    if (juegoTerminado) return;

    const filaClick = parseInt(e.target.dataset.fila);
    const colClick = parseInt(e.target.dataset.col);
    intentos++;

    if (filaClick === tesoroX && colClick === tesoroY) {
        e.target.style.backgroundColor = "gold";
        e.target.innerText = "X";
        mensajeElemento.innerText = "Has descubierto el tesoro.";
        juegoTerminado = true;
    } else {
        if (intentos >= maximo) {
            mensajeElemento.innerText = "Perdiste. El tesoro estaba en la fila " + tesoroX +  " columna " + tesoroY;
            marcarTesoro();
            juegoTerminado = true;
        } else {
            const pista = obtenerPista(filaClick, colClick);
            e.target.style.backgroundColor = "#ffcccc";
            mensajeElemento.innerText = "Intento " + intentos + " de " + maximo + ". El tesoro está al " + pista;
        }
    }
}

function obtenerPista(f, c) {
    let vertical = "";
    let horizontal = "";

    if (f > tesoroX) vertical = "Norte";
    else if (f < tesoroX) vertical = "Sur";

    if (c > tesoroY) horizontal = "Oeste";
    else if (c < tesoroY) horizontal = "Este";

    return vertical + horizontal;
}

function marcarTesoro() {
    const casillas = document.querySelectorAll('.casilla');
    casillas.forEach(c => {
        if (parseInt(c.dataset.fila) === tesoroX && parseInt(c.dataset.col) === tesoroY) {
            c.style.backgroundColor = "orange";
            c.innerText = "X";
        }
    });
}