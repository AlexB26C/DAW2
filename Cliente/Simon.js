function iluminar (color){

    let elementos = document.getElementById(color)
    elementos.classList.replace('off', 'on');
}

function apagar (color){
    let elementos = document.getElementById(color)
    elementos.classList.replace('on', 'off');
}

const listaColores = ['rojo', 'verde', 'blanco', 'azul'];
let secuenciaMaquina = [];
let secuenciaJugador = [];
let turnoJugador = false
let velocidad = 800;
let rondaActual = 1;

const botonesColor = document.querySelectorAll('.color');
const mensaje = document.getElementById('mensaje');



document.getElementById('baja').addEventListener('click', () => iniciarJuego(4,900));
document.getElementById('media').addEventListener('click', () => iniciarJuego(7,550));
document.getElementById('alta').addEventListener('click', () => iniciarJuego(10,300));

function iniciarJuego(cantidadColores, msVelocidad){
    secuenciaJugador = [];
    secuenciaMaquina = [];
    velocidad = msVelocidad;
    turnoJugador = false;
    mensaje.textContent = 'Observa la secuencia...';
    rondaActual = 1;

    for (let i = 0; i < cantidadColores; i++) {
        const indiceAleatorio = Math.floor(Math.random() * listaColores.length);
        secuenciaMaquina.push(listaColores[indiceAleatorio]);
    }

    reproducirRonda()
}

function reproducirRonda(){
    turnoJugador = false;
    secuenciaJugador = [];
    mensaje.textContent = `Ronda ${rondaActual}`;

    const subSecuencia = secuenciaMaquina.slice(0, rondaActual);
    let tiempo = 600;

    for (const color of subSecuencia){
        setTimeout(() => iluminar(color), tiempo);
        setTimeout(() => apagar(color), tiempo + velocidad / 2);
        tiempo += velocidad;
    }

    setTimeout(() => {
        turnoJugador = true;
        mensaje.textContent = '!Tu turno¡'
    }, tiempo);
}

botonesColor.forEach((boton) => {
    const color = boton.getAttribute('atributoColor');

    boton.addEventListener('click', () => {
        if (!turnoJugador) return;

        iluminar(color);
        setTimeout(() => apagar(color), 250);

        secuenciaJugador.push(color);
        comprobarJugada();
    })
})

function comprobarJugada(){
    const indiceActual = secuenciaJugador.length - 1;
    if (secuenciaJugador[indiceActual] !== secuenciaMaquina[indiceActual]) {
        turnoJugador = false;
        mensaje.textContent = 'Fallaste';
        return;
    }

    if (secuenciaJugador.length === rondaActual){
        turnoJugador = false;
        if (rondaActual === secuenciaMaquina.length){
            mensaje.textContent = 'Ganaste';
        } else {
            rondaActual++;
            mensaje.textContent = 'Siguiente ronda';
            setTimeout(() => reproducirRonda(), 1000);
        }
    }
}






















/*let secuencia = prompt('Que secuencia quieres mostrar: ').toLowerCase();
let arrSecuencia = secuencia.split("")

let tiempo = 500;

for (const iteracion of arrSecuencia) {
    setTimeout(() => iluminar(iteracion), tiempo);
    setTimeout(() => apagar(iteracion), tiempo + 800);
    tiempo+=1200;
}

const Jugador = document.getElementById('miJugador');

Jugador.innerHTML = "<p id='nombre'>Nombre: Juan</p>" + "<p id='edad'>Edad: 18</p>" + "<img src='Captura%20de%20pantalla%202026-11-12%20091029.png'>" + "<div id='divPartidas'>Partidas</div>"

const divPartidas = document.getElementById('divPartidas');

divPartidas.innerHTML = "<p id='ganadas'>Ganadas: 15</p>" + "<p id='perdidas'>Perdidas: 5</p>";

Jugador.appendChild(divPartidas)

let grabando = false;
let colores = document.querySelectorAll('.color');
const secuencia = document.getElementById('secuencia');
const grabar = document.getElementById('grabar');
let arrSecuencia = [];

grabar.addEventListener('click', () => {
    grabando = true;
    arrSecuencia = [];
})


colores.forEach(color => {
    const valor = color.getAttribute('atributoColor');
    color.addEventListener('click', () => {
        if (grabando){
            iluminar(valor)
            arrSecuencia.push(valor);
            setTimeout(() => apagar(valor), 500);
        }
    })
})

secuencia.addEventListener('click', () => {
    if (grabando){
        grabando = false;
        alert(arrSecuencia.join(' - '))
    }
})
*/

