const alumnos = ["Ana", "Bruno", "Carla", "Diego", "Elena", "Fran"];
const notas = [9.2, 4.7, 6.5, 2.3, 10, 5.0];

// 1. Recorrer y mostrar la nota de cada alumno (futuro: función mostrarNotas)
for (let i = 0; i < alumnos.length; i++) {
    console.log(alumnos[i] + " tiene un " + notas[i]);
}

// 2. Generar el array de códigos usando switch como control de errores (futuro: función clasificarNotas)
const arrayClasificacion = [];

for (let i = 0; i < notas.length; i++) {
    const notaEntera = Math.floor(notas[i]);

    switch (notaEntera) {
        case 0:
        case 1:
        case 2:
        case 3:
        case 4:
            arrayClasificacion.push(1); // Suspenso
            break;
        case 5:
        case 6:
            arrayClasificacion.push(2); // Aprobado
            break;
        case 7:
        case 8:
            arrayClasificacion.push(3); // Notable
            break;
        case 9:
        case 10:
            arrayClasificacion.push(4); // Sobresaliente
            break;
        default:
            console.log("Error: la nota " + notas[i] + " no es válida. Las notas van de 0 a 10.");
            arrayClasificacion.push(0); // Código 0 para indicar dato erróneo sin perder la posición
    }
}

// 3. Contabilizar resultados a partir del array de códigos y mostrar resumen (futuro: función mostrarResumen)
let suspensos = 0;
let aprobados = 0;
let notables = 0;
let sobresalientes = 0;

for (let i = 0; i < arrayClasificacion.length; i++) {
    switch (arrayClasificacion[i]) {
        case 1:
            suspensos++;
            break;
        case 2:
            aprobados++;
            break;
        case 3:
            notables++;
            break;
        case 4:
            sobresalientes++;
            break;
        default:
            console.log("Código de clasificación no reconocido en la posición " + i);
    }
}

console.log("\n--- Resumen de calificaciones ---");
console.log("Suspensos: " + suspensos);
console.log("Aprobados: " + aprobados);
console.log("Notables: " + notables);
console.log("Sobresalientes: " + sobresalientes);

// ÁMBITOS (SCOPES): En este código hay 6 ámbitos en total: 1 ámbito global (donde viven alumnos, notas, arrayClasificacion y los contadores, accesibles en todo el archivo) y 5 ámbitos de bloque creados por las llaves { } de los 3 bucles for (cada uno con su propia variable local "i") y los 2 bloques switch (donde vive "notaEntera" en el primero y los casos de cada switch).