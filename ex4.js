const prompt = require('prompt-sync')();

const biblioteca = [];

function Libro(titulo, autor, anio, disponible) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.disponible = disponible;
}

/*
biblioteca.push(new Libro("Cien años de soledad", "Gabriel García Márquez", 1967, true));
biblioteca.push(new Libro("Ficciones", "Jorge Luis Borges", 1944, false));
biblioteca.push(new Libro("El amor en los tiempos del cólera", "Gabriel García Márquez", 1985, true));
biblioteca.push(new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 1605, true));
*/

function clasificarAntiguedadLibro(anio) {
    const anioActual = 2026;
    const edad = anioActual - anio;
    if (edad < 10) {
        return "Contemporáneo";
    } else {
        if (edad <= 50) {
            return "Moderno";
        } else {
            return "Clásico";
        }
    }
}

function registrarLibro() {
    const titulo = prompt("Título: ");
    const autor = prompt("Autor: ");
    const anio = parseInt(prompt("Año de publicación: "));
    const dispInput = prompt("¿Está disponible? (s/n): ");
    const disponible = dispInput.toLowerCase() === "s";

    const nuevoLibro = new Libro(titulo, autor, anio, disponible);
    biblioteca.push(nuevoLibro);
    console.log("\nLibro registrado con éxito.\n");
}

function buscarPorAutor() {
    const autorBusqueda = prompt("Nombre del autor a buscar: ");
    const librosAutor = biblioteca.filter(l => l.autor.toLowerCase().includes(autorBusqueda.toLowerCase()));

    console.log("\n--- RESULTADOS ---");
    for (let i = 0; i < librosAutor.length; i++) {
        const l = librosAutor[i];
        console.log(`"${l.titulo}" (${l.anio}) - Disponible: ${l.disponible ? "Sí" : "No"} | Clasificación: ${clasificarAntiguedadLibro(l.anio)}`);
    }
    console.log("------------------\n");
}

function mostrarDisponibles() {
    const disponibles = biblioteca.filter(l => l.disponible);

    console.log("\n--- LIBROS DISPONIBLES ---");
    for (let i = 0; i < disponibles.length; i++) {
        const l = disponibles[i];
        console.log(`"${l.titulo}" por ${l.autor} | Clasificación: ${clasificarAntiguedadLibro(l.anio)}`);
    }
    console.log("--------------------------\n");
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== BIBLIOTECA DIGITAL ===");
        console.log("1. Registrar Libro");
        console.log("2. Buscar Libros por Autor");
        console.log("3. Filtrar Libros Disponibles");
        console.log("4. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarLibro();
                break;
            case "2":
                buscarPorAutor();
                break;
            case "3":
                mostrarDisponibles();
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