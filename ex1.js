const prompt = require('prompt-sync')();

const inventario = [];

function Producto(codigo, nombre, categoria, precio, cantidad) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = precio;
    this.cantidad = cantidad;
}

/*
inventario.push(new Producto("P001", "Laptop", "Tecnología", 800, 10));
inventario.push(new Producto("P002", "Mouse", "Tecnología", 25, 3));
inventario.push(new Producto("P003", "Teclado", "Tecnología", 45, 12));
inventario.push(new Producto("P004", "Monitor", "Tecnología", 150, 2));
*/

function registrarProducto() {
    const codigo = prompt("Código: ");
    const nombre = prompt("Nombre: ");
    const categoria = prompt("Categoría: ");
    const precio = parseFloat(prompt("Precio: "));
    const cantidad = parseInt(prompt("Cantidad: "));

    const nuevoProducto = new Producto(codigo, nombre, categoria, precio, cantidad);
    inventario.push(nuevoProducto);
    console.log("\nProducto registrado con éxito.\n");
}

const calcularValorTotal = (lista) => lista.reduce((acumulador, item) => acumulador + (item.precio * item.cantidad), 0);

function obtenerStockBajo() {
    return inventario.filter(item => item.cantidad < 5);
}

function mostrarInventario() {
    console.log("\n--- INVENTARIO ---");
    for (let i = 0; i < inventario.length; i++) {
        const prod = inventario[i];
        console.log(`[${prod.codigo}] ${prod.nombre} | ${prod.categoria} | $${prod.precio} | Stock: ${prod.cantidad}`);
    }
    console.log("------------------\n");
}

function iniciarMenu() {
    let activo = true;

    while (activo) {
        console.log("=== MENÚ INVENTARIO ===");
        console.log("1. Registrar Producto");
        console.log("2. Mostrar Inventario");
        console.log("3. Calcular Valor Total");
        console.log("4. Filtrar Stock Bajo (< 5)");
        console.log("5. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                registrarProducto();
                break;
            case "2":
                mostrarInventario();
                break;
            case "3":
                const total = calcularValorTotal(inventario);
                console.log(`\nValor Total: $${total.toFixed(2)}\n`);
                break;
            case "4":
                const bajoStock = obtenerStockBajo();
                console.log("\n--- STOCK BAJO ---");
                for (let i = 0; i < bajoStock.length; i++) {
                    const prod = bajoStock[i];
                    console.log(`${prod.nombre} (Stock: ${prod.cantidad})`);
                }
                console.log("------------------\n");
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