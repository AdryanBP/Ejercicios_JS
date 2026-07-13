const prompt = require('prompt-sync')();

function CuentaBancaria(titular, saldoInicial, tipoCuenta) {
    this.titular = titular;
    this.saldo = saldoInicial;
    this.tipoCuenta = tipoCuenta;

    this.depositar = function(monto) {
        if (monto > 0) {
            this.saldo += monto;
            console.log(`\nDepósito exitoso. Nuevo saldo: $${this.saldo.toFixed(2)}\n`);
        } else {
            console.log("\nMonto de depósito no válido.\n");
        }
    };

    this.retirar = function(monto) {
        if (monto > 0 && monto <= this.saldo) {
            this.saldo -= monto;
            console.log(`\nRetiro exitoso. Nuevo saldo: $${this.saldo.toFixed(2)}\n`);
        } else {
            console.log("\nFondos insuficientes o monto no válido.\n");
        }
    };

    this.consultar = function() {
        console.log(`\n--- CONSULTA DE CUENTA ---`);
        console.log(`Titular: ${this.titular}`);
        console.log(`Tipo: ${this.tipoCuenta}`);
        console.log(`Saldo actual: $${this.saldo.toFixed(2)}`);
        console.log(`--------------------------\n`);
    };
}


const testCuenta = new CuentaBancaria("Juan Pérez", 1500.00, "Ahorros");


function iniciar() {
    let cuenta;
    if (typeof testCuenta !== 'undefined') {
        cuenta = testCuenta;
        console.log(`\n--- Usando Cuenta de Prueba: ${cuenta.titular} ---`);
    } else {
        console.log("=== APERTURA DE CUENTA BANCARIA ===");
        const titular = prompt("Nombre del titular: ");
        const saldoInicial = parseFloat(prompt("Depósito inicial: "));
        const tipoCuenta = prompt("Tipo de cuenta (Ahorros / Corriente): ");
        cuenta = new CuentaBancaria(titular, saldoInicial, tipoCuenta);
    }
    let activo = true;

    while (activo) {
        console.log("=== SISTEMA BANCARIO ===");
        console.log("1. Depositar");
        console.log("2. Retirar");
        console.log("3. Consultar Cuenta");
        console.log("4. Salir");

        const opcion = prompt("Seleccione: ");

        switch (opcion) {
            case "1":
                const dep = parseFloat(prompt("Monto a depositar: "));
                cuenta.depositar(dep);
                break;
            case "2":
                const ret = parseFloat(prompt("Monto a retirar: "));
                cuenta.retirar(ret);
                break;
            case "3":
                cuenta.consultar();
                break;
            case "4":
                activo = false;
                break;
            default:
                console.log("\nOpción no válida.\n");
        }
    }
}

iniciar();