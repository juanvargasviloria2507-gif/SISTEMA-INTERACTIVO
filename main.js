// ===============================
// Selección de elementos del DOM
// ===============================

const input = document.getElementById("tareaInput");
const boton = document.querySelector("#agregarBtn");
const lista = document.getElementById("listaNotas");

// Verificar elementos en consola
console.log(input);
console.log(boton);
console.log(lista);

// ===============================
// Arreglo de notas
// ===============================

let notas = [];

// ===============================
// Función para guardar en Local Storage
// ===============================

function guardarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));
    console.log("Notas guardadas en Local Storage");
}

// ===============================
// Función para crear notas en el DOM
// ===============================

function crearNota(notaTexto) {

    // Crear li
    const li = document.createElement("li");
    li.textContent = notaTexto + " ";

    // Crear botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    // Agregar botón al li
    li.appendChild(btnEliminar);

    // Agregar li a la lista
    lista.appendChild(li);

    // Evento eliminar
    btnEliminar.addEventListener("click", () => {

        // Eliminar del DOM
        lista.removeChild(li);

        // Eliminar del arreglo
        notas = notas.filter(nota => nota !== notaTexto);

        // Guardar cambios
        guardarNotas();

        // Mensaje consola
        console.log("Nota eliminada");
    });
}

// ===============================
// Evento agregar nota
// ===============================

boton.addEventListener("click", () => {

    // Validar input vacío
    if (input.value.trim() === "") {
        alert("Por favor escribe una nota");
        return;
    }

    const nuevaNota = input.value;

    // Agregar al arreglo
    notas.push(nuevaNota);

    // Crear nota en pantalla
    crearNota(nuevaNota);

    // Guardar en local storage
    guardarNotas();

    // Mensaje consola
    console.log("Nota agregada:", nuevaNota);

    // Limpiar input
    input.value = "";

    // Enfocar input
    input.focus();
});

// ===============================
// Cargar notas al iniciar
// ===============================

const notasGuardadas = localStorage.getItem("notas");

if (notasGuardadas) {

    notas = JSON.parse(notasGuardadas);

    notas.forEach(nota => {
        crearNota(nota);
    });

    console.log(`${notas.length} notas cargadas`);
}