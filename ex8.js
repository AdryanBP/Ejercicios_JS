const prompt = require('prompt-sync')();

const habitaciones = [];

function Habitacion(numero, tipo, precio, disponible) {
    this.numero = numero;
    this.tipo = tipo;
    this.precio = precio;
    this.disponible = disponible;
}

/*
habitaciones.push(new Habitacion(101, "Simple", 45, true));
habitaciones.push(new Habitacion(102, "Doble", 75, false));
habitaciones.push(new Habitacion(201, "Suite", 150, true));
*/

function registrarHabitacion() {
    const numero = parseInt(prompt("Número de habitación: "));
    const tipo = prompt("Tipo (Simple/Doble/Suite): ");
    const precio = parseFloat(prompt("Precio por noche: "));
    const dispInput = prompt("¿Está disponible? (s/n): ");
    const disponible = dispInput.toLowerCase() === "s";

    const nueva = new Habitacion(numero, tipo, precio, disponible);
    habitaciones.push(nueva);
    console.log("\nHabitación registrada con éxito.\n");
}

function mostrarDisponibles() {
    const disponibles = habitaciones.filter(h => h.disponible);

    console.log("\n--- HABITACIONES DISPONIBLES ---");
    for (let i = 0; i < disponibles.length; i++) {
        const h = disponibles[i];
        console.log(`Habitación N°: ${h.numero} | Tipo: ${h.tipo} | Precio: $${h.precio}/noche`);
    }
    console.log("--------------------------------\n");
}

function reservarHabitacion() {
    const num = parseInt(prompt("Número de la habitación a reservar: "));
    const habitacion = habitaciones.find(h => h.numero === num);

    if (habitacion) {
        if (habitacion.disponible) {
            habitacion.disponible = false;
            console.log(`\nHabitación N° ${num} reservada con éxito.\n`);
        } else {
            console.log("\nLa habitación ya se encuentra reservada u ocupada.\n");
        }
    } else {
        console.log("\nNo se encontró ninguna habitación con ese número.\n");
    }
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== RESERVAS DE HOTEL ===");
        console.log("1. Registrar Habitación");
        console.log("2. Mostrar Habitaciones Disponibles");
        console.log("3. Reservar una Habitación");
        console.log("4. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarHabitacion();
                break;
            case "2":
                mostrarDisponibles();
                break;
            case "3":
                reservarHabitacion();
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