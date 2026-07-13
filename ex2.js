const prompt = require('prompt-sync')();

const estudiantes = [];

/*
estudiantes.push({
    nombre: "Ana Gómez",
    notas: [9, 8, 10],
    asistencia: 95
});
estudiantes.push({
    nombre: "Carlos Pérez",
    notas: [6, 7, 5],
    asistencia: 80
});
estudiantes.push({
    nombre: "María Lopez",
    notas: [4, 5, 3],
    asistencia: 65
});
*/

const calcularPromedio = (listaNotas) => {
    let suma = 0;
    let i = 0;
    while (i < listaNotas.length) {
        suma += listaNotas[i];
        i++;
    }
    return listaNotas.length > 0 ? suma / listaNotas.length : 0;
};

function clasificarRendimiento(promedio) {
    if (promedio >= 9) {
        return "Excelente";
    } else {
        if (promedio >= 7) {
            return "Bueno";
        } else {
            if (promedio >= 5) {
                return "Regular";
            } else {
                return "Insuficiente";
            }
        }
    }
}

function registrarEstudiante() {
    const nombre = prompt("Nombre del estudiante: ");
    const notas = [];
    let agregarMas = "s";

    while (agregarMas.toLowerCase() === "s") {
        const nota = parseFloat(prompt("Nota: "));
        notas.push(nota);
        agregarMas = prompt("¿Desea agregar otra nota? (s/n): ");
    }

    const asistencia = parseInt(prompt("Porcentaje de asistencia: "));

    estudiantes.push({
        nombre: nombre,
        notas: notas,
        asistencia: asistencia
    });
    console.log("\nEstudiante registrado con éxito.\n");
}

function mostrarEstudiantes() {
    console.log("\n--- LISTA DE ESTUDIANTES ---");
    for (let i = 0; i < estudiantes.length; i++) {
        const est = estudiantes[i];
        let notasTexto = "";
        
        for (let j = 0; j < est.notas.length; j++) {
            notasTexto += est.notas[j] + " ";
        }

        console.log(`Nombre: ${est.nombre} | Notas: [ ${notasTexto}] | Asistencia: ${est.asistencia}%`);
    }
    console.log("----------------------------\n");
}

function generarReportePromedios() {
    return estudiantes.map(est => {
        const promedioFinal = calcularPromedio(est.notas);
        return {
            nombre: est.nombre,
            promedio: promedioFinal,
            rendimiento: clasificarRendimiento(promedioFinal)
        };
    });
}

function mostrarAprobados() {
    const reportes = generarReportePromedios();
    const aprobados = reportes.filter(est => est.promedio >= 7);

    console.log("\n--- ESTUDIANTES APROBADOS ---");
    for (let i = 0; i < aprobados.length; i++) {
        const est = aprobados[i];
        console.log(`Nombre: ${est.nombre} | Promedio: ${est.promedio.toFixed(2)} | Rendimiento: ${est.rendimiento}`);
    }
    console.log("-----------------------------\n");
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== MENÚ GESTIÓN DE ESTUDIANTES ===");
        console.log("1. Registrar Estudiante");
        console.log("2. Mostrar Estudiantes y Notas");
        console.log("3. Mostrar Reporte de Promedios (map)");
        console.log("4. Mostrar Solo Aprobados (filter)");
        console.log("5. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarEstudiante();
                break;
            case "2":
                mostrarEstudiantes();
                break;
            case "3":
                const reportes = generarReportePromedios();
                console.log("\n--- REPORTE GENERAL ---");
                for (let i = 0; i < reportes.length; i++) {
                    const r = reportes[i];
                    console.log(`Estudiante: ${r.nombre} | Promedio: ${r.promedio.toFixed(2)} | Rendimiento: ${r.rendimiento}`);
                }
                console.log("-----------------------\n");
                break;
            case "4":
                mostrarAprobados();
                break;
            case "5":
                activo = false;
                break;
            default:
                console.log("\nOpción no válida.\n");
        }
    }
}

iniciarMenu();