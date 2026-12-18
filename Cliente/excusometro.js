let formulario = document.getElementById('form-excusa');

formulario.addEventListener('submit', (e) => {
    //1. Al enviar el formulario, impide que la página se recargue.
    e.preventDefault();

    //2. Lee el nombre, la práctica, el **texto visible** del motivo (no el `value`) y si está marcado el modo dramático.
    const nombre = document.getElementById('nombre').value;
    const practica = document.getElementById('practica').value;

    const motivo = document.getElementById('motivo');
    const textoMotivo = motivo.options[motivo.selectedIndex].text;

    const checkbox = document.getElementById('drama').checked;

    //3. Si falta el nombre o la práctica, avisa y no hagas nada más.
    if (nombre === '' || practica === '' ) {
        alert('No has escrito el nombre y/o la práctica')
        return;
    }

    //4. Rellena `#out-nombre`, `#out-practica` y `#out-motivo` con lo que has leído.
    document.getElementById('out-nombre').innerText = nombre;
    document.getElementById('out-practica').innerText = practica;
    document.getElementById('out-motivo').innerText = textoMotivo;

    //5. Si el modo dramático está marcado, añade la clase `dramatica` a `#excusa`. Si no lo está, quítala.
    let excusa = document.getElementById('excusa');

    if (checkbox) {
        excusa.classList.add('dramatica')
    } else {
        excusa.classList.remove('dramatica')
    }
});