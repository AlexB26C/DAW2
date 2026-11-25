function iluminar (letra){

    let elementos = selectID(letra)
    elementos.classList.replace('off', 'on');
}

function apagar (letra){
    let elementos = selectID(letra);
    elementos.classList.replace('on', 'off');
}

function selectID (letra){
    let idColor = '';

    switch (letra){
        case 'r': idColor = 'rojo'; break;
        case 'v': idColor = 'verde'; break;
        case 'a': idColor = 'azul'; break;
        case 'b': idColor = 'blanco'; break;
        default: return;
    }

    return document.getElementById(idColor);
}

let secuencia = prompt('Que secuencia quieres mostrar: ').toLowerCase();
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


/*let nombre = document.createElement("p");
let edad = document.createElement("p");
let imagen = document.createElement("img");
let divPartidas = document.createElement("div");
let ganadas = document.createElement("p");
let perdidas = document.createElement("p");

nombre.innerText = "Nombre: Juan";
edad.innerText = "Edad: 18";
imagen.src = "Captura de pantalla 2026-11-12 091029.png";
ganadas.innerText = "Ganadas: 15";
perdidas.innerText = "Perdidas: 5";

Jugador.appendChild(nombre);
Jugador.appendChild(edad);
Jugador.appendChild(imagen);
Jugador.appendChild(divPartidas);
divPartidas.appendChild(ganadas);
divPartidas.appendChild(perdidas);*/
