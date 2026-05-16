// Gestión de datos en JavaScript
// Crear un objeto para almacenar información de productos
let productos = {
    producto1: {
        id: 1,
        nombre: "Camiseta",
        precio: 150000,
    },

    producto2: {
        id: 2,
        nombre: "Pantalón",
        precio: 200000,
    },

    producto3: {
        id: 3,
        nombre: "Lampara",
        precio: 300000,
    },

    producto4: {
        id: 4,
        nombre: "Silla",
        precio: 400000,
    }
}

// Validar los productos antes de imprimirlos
function validarProducto(producto) {
    if (typeof producto.id !== "number" || producto.id <= 0) {
        console.log(`ID invalido: ${producto.id}`);
        return false;
    }

    if (typeof producto.nombre !== "string" || producto.nombre.trim() === "") {
        console.log(`Nombre invalido: ${producto.nombre}`);
        return false;
    }

    if (typeof producto.precio !== "number" || producto.precio <= 0) {
        console.log(`Precio invalido: ${producto.precio}`);
        return false;
    }

    return true;
}

// Imprimir los productos validados
for (let producto in productos) {
    if (validarProducto(productos[producto])) {
        console.log(productos[producto]);
    }
}

// Uso de Set para almacenar números únicos y Map para almacenar productos con ID como clave
let numeros = new Set();
    
numeros.add(1);
numeros.add(2);
numeros.add(3);
numeros.add(3);
numeros.add(4);
numeros.add(4);

// Verificar si un número existe en el Set
console.log(numeros.has(3));

numeros.delete(2);

// Imprimir los números únicos
for (let numero of numeros) {
    console.log(numero);
}

// Crear un Map para almacenar productos con ID como clave
let productosMap = new Map();

productosMap.set("Ropa", ["Camiseta", "Pantalón"]);
productosMap.set("Iluminación", ["Lampara"]);
productosMap.set("Muebles", ["Silla"]);

// Imprimir los productos almacenados en el Map
productosMap.forEach((value, key) => {
    console.log(`Categoria: ${key}, Productos: ${value.join(", ")}`);
});