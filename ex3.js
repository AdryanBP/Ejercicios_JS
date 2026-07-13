const prompt = require('prompt-sync')();

const vehiculos = [];

function Vehiculo(placa, marca, anio, kilometraje) {
    this.placa = placa;
    this.marca = marca;
    this.anio = anio;
    this.kilometraje = kilometraje;
}

/*
vehiculos.push(new Vehiculo("ABC-123", "Toyota", 2023, 15000));
vehiculos.push(new Vehiculo("XYZ-789", "Chevrolet", 2015, 85000));
vehiculos.push(new Vehiculo("LMN-456", "Ford", 2005, 180000));
*/

function clasificarAntiguedad(anio) {
    const anioActual = 2026;
    const antiguedad = anioActual - anio;
    if (antiguedad < 5) {
        return "Nuevo";
    } else {
        if (antiguedad <= 15) {
            return "Seminuevo";
        } else {
            return "Antiguo";
        }
    }
}

function registrarVehiculo() {
    const placa = prompt("Placa: ");
    const marca = prompt("Marca: ");
    const anio = parseInt(prompt("Año: "));
    const kilometraje = parseFloat(prompt("Kilometraje: "));

    const nuevoVehiculo = new Vehiculo(placa, marca, anio, kilometraje);
    vehiculos.push(nuevoVehiculo);
    console.log("\nVehículo registrado con éxito.\n");
}

function mostrarVehiculos() {
    console.log("\n--- VEHÍCULOS ---");
    for (let i = 0; i < vehiculos.length; i++) {
        const v = vehiculos[i];
        console.log(`Placa: ${v.placa} | Marca: ${v.marca} | Año: ${v.anio} | Km: ${v.kilometraje} | Clasificación: ${clasificarAntiguedad(v.anio)}`);
    }
    console.log("-----------------\n");
}

function obtenerMayorKilometraje() {
    if (vehiculos.length === 0) return null;
    let mayor = vehiculos[0];
    for (let i = 1; i < vehiculos.length; i++) {
        if (vehiculos[i].kilometraje > mayor.kilometraje) {
            mayor = vehiculos[i];
        }
    }
    return mayor;
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== GESTIÓN DE VEHÍCULOS ===");
        console.log("1. Registrar Vehículo");
        console.log("2. Mostrar Todos los Vehículos");
        console.log("3. Encontrar Vehículo con Mayor Kilometraje");
        console.log("4. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarVehiculo();
                break;
            case "2":
                mostrarVehiculos();
                break;
            case "3":
                const mayorKm = obtenerMayorKilometraje();
                if (mayorKm) {
                    console.log(`\nVehículo con mayor kilometraje: ${mayorKm.marca} (${mayorKm.placa}) - ${mayorKm.kilometraje} Km\n`);
                } else {
                    console.log("\nNo hay vehículos registrados.\n");
                }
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