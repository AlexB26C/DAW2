let miFormulario = document.getElementById("form-excusa")

function rellenarTexto(nombre, practica, motivo, drama){
    document.getElementById("out-nombre").innerText=nombre
    document.getElementById("out-practica").innerText=practica
    document.getElementById("out-motivo").innerText=motivo

    let excusa = document.getElementById("excusa");
    if (drama){
        excusa.classList.add("dramatica")
    } else {
        excusa.classList.remove("dramatica")
    }
}

function recorrerMotivo () {
    let motivos = document.getElementById("motivo").options;

    for (let motivo of motivos) {
        if (motivo.selected) {
            return motivo.text;
        }
    }
}

miFormulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const practica = document.getElementById("practica").value;
    const drama = document.getElementById("drama").checked;

    const miMotivo = recorrerMotivo();

    if (nombre === "" || practica === ""){
        alert("Te falta el nombre y/o la práctica")
        return;
    } else {
        rellenarTexto(nombre, practica, miMotivo, drama);
    }
})