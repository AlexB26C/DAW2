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