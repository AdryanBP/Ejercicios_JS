const prompt = require('prompt-sync')();

const empleados = [];

function Empleado(nombre, departamento, salario, experiencia) {
    this.nombre = nombre;
    this.departamento = departamento;
    this.salario = salario;
    this.experiencia = experiencia;
}

/*
empleados.push(new Empleado("Juan Pérez", "Desarrollo", 2500, 1));
empleados.push(new Empleado("Ana Torres", "Diseño", 3200, 4));
empleados.push(new Empleado("Luis Rojas", "Sistemas", 4500, 8));
*/

function clasificarExperiencia(anios) {
    if (anios < 2) {
        return "Junior";
    } else {
        if (anios <= 5) {
            return "Semi-Senior";
        } else {
            return "Senior";
        }
    }
}

function registrarEmpleado() {
    const nombre = prompt("Nombre: ");
    const departamento = prompt("Departamento: ");
    const salario = parseFloat(prompt("Salario: "));
    const experiencia = parseInt(prompt("Años de experiencia: "));

    const nuevo = new Empleado(nombre, departamento, salario, experiencia);
    empleados.push(nuevo);
    console.log("\nEmpleado registrado con éxito.\n");
}

function calcularSalarioPromedio() {
    if (empleados.length === 0) return 0;
    const suma = empleados.reduce((acum, emp) => acum + emp.salario, 0);
    return suma / empleados.length;
}

function obtenerSalarioMasAlto() {
    if (empleados.length === 0) return null;
    return empleados.reduce((max, emp) => emp.salario > max.salario ? emp : max, empleados[0]);
}

function mostrarEmpleados() {
    console.log("\n--- LISTA DE EMPLEADOS ---");
    for (let i = 0; i < empleados.length; i++) {
        const emp = empleados[i];
        console.log(`${emp.nombre} | ${emp.departamento} | Salario: $${emp.salario} | Exp: ${emp.experiencia} años [${clasificarExperiencia(emp.experiencia)}]`);
    }
    console.log("--------------------------\n");
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== GESTIÓN DE EMPLEADOS ===");
        console.log("1. Registrar Empleado");
        console.log("2. Mostrar Empleados");
        console.log("3. Calcular Salario Promedio");
        console.log("4. Ver Empleado con Salario Más Alto");
        console.log("5. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarEmpleado();
                break;
            case "2":
                mostrarEmpleados();
                break;
            case "3":
                const prom = calcularSalarioPromedio();
                console.log(`\nSalario Promedio: $${prom.toFixed(2)}\n`);
                break;
            case "4":
                const top = obtenerSalarioMasAlto();
                if (top) {
                    console.log(`\nSalario Más Alto: ${top.nombre} ($${top.salario})\n`);
                } else {
                    console.log("\nNo hay empleados registrados.\n");
                }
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