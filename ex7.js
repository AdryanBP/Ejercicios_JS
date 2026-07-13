const prompt = require('prompt-sync')();

const registrosClima = [];

/*
registrosClima.push({ ciudad: "Bogotá", temperatura: 8 });
registrosClima.push({ ciudad: "Medellín", temperatura: 22 });
registrosClima.push({ ciudad: "Cali", temperatura: 30 });
*/

function clasificarClima(temp) {
    if (temp < 10) {
        return "Frío";
    } else {
        if (temp <= 22) {
            return "Templado";
        } else {
            return "Cálido";
        }
    }
}

function mostrarRecomendacion(clima) {
    switch (clima) {
        case "Frío":
            console.log("Recomendación: Usa ropa abrigada y reduce el tiempo al aire libre.");
            break;
        case "Templado":
            console.log("Recomendación: Clima agradable. Ideal para realizar actividades al aire libre.");
            break;
        case "Cálido":
            console.log("Recomendación: Hidrátate constantemente y utiliza protección solar.");
            break;
        default:
            console.log("Recomendación: Sin recomendaciones específicas.");
    }
}

function registrarTemperatura() {
    const ciudad = prompt("Ciudad: ");
    const temperatura = parseFloat(prompt("Temperatura (°C): "));
    registrosClima.push({ ciudad, temperatura });
    console.log("\nTemperatura registrada con éxito.\n");
}

function mostrarResumen() {
    if (registrosClima.length === 0) {
        console.log("\nNo hay registros disponibles.\n");
        return;
    }

    let max = registrosClima[0];
    let min = registrosClima[0];
    let suma = 0;

    for (let i = 0; i < registrosClima.length; i++) {
        const reg = registrosClima[i];
        suma += reg.temperatura;
        if (reg.temperatura > max.temperatura) max = reg;
        if (reg.temperatura < min.temperatura) min = reg;
    }

    const promedio = suma / registrosClima.length;

    console.log("\n--- RESUMEN METEOROLÓGICO ---");
    console.log(`Máxima: ${max.ciudad} con ${max.temperatura}°C`);
    console.log(`Mínima: ${min.ciudad} con ${min.temperatura}°C`);
    console.log(`Promedio: ${promedio.toFixed(2)}°C`);
    console.log("-----------------------------\n");
}

function consultarCiudad() {
    const ciudadBuscar = prompt("Nombre de la ciudad: ");
    const registro = registrosClima.find(r => r.ciudad.toLowerCase() === ciudadBuscar.toLowerCase());

    if (registro) {
        const clima = clasificarClima(registro.temperatura);
        console.log(`\nCiudad: ${registro.ciudad} | Temperatura: ${registro.temperatura}°C | Clima: ${clima}`);
        mostrarRecomendacion(clima);
        console.log("");
    } else {
        console.log("\nCiudad no registrada en el sistema.\n");
    }
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== SISTEMA METEOROLÓGICO ===");
        console.log("1. Registrar Temperatura");
        console.log("2. Mostrar Resumen (Máx, Mín, Promedio)");
        console.log("3. Consultar Clima y Recomendaciones");
        console.log("4. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarTemperatura();
                break;
            case "2":
                mostrarResumen();
                break;
            case "3":
                consultarCiudad();
                break;
            case "4":
                activo = false;
                break;
            default:
                console.log("\nOpción no válida.\n");
        }
    }
}

iniciarMenu();