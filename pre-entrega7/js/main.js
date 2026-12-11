// ========================================
// SIMULADOR DE ACADEMIA DEPORTIVA
// INTERFAZ DINAMICA CON DOM Y EVENTOS
// ========================================

// ========================================
// CLASE JUGADOR
// ========================================

class Jugador {
    constructor(id, nombre, edad, categoria, posicion) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.categoria = categoria;
        this.posicion = posicion;
    }

    actualizarCategoria() {
        if (this.edad <= 12) {
            this.categoria = "Infantil";
        } else if (this.edad <= 15) {
            this.categoria = "Cadetes";
        } else if (this.edad <= 18) {
            this.categoria = "Juvenil";
        } else {
            this.categoria = "Adultos";
        }
    }
}

// ========================================
// ARRAY DE OBJETOS
// ========================================

const jugadoresAcademia = [
    new Jugador(1, "Juan Pérez", 12, "Infantil", "Base"),
    new Jugador(2, "Pedro Gómez", 15, "Cadetes", "Alero"),
    new Jugador(3, "Lucas Fernández", 18, "Juvenil", "Pivot")
];

// Próximo ID disponible
let siguienteId = 4;

// ========================================
// SELECCION DE ELEMENTOS DEL DOM
// ========================================

const formulario = document.querySelector("#form-jugador");
const inputNombre = document.querySelector("#nombre");
const inputEdad = document.querySelector("#edad");
const inputPosicion = document.querySelector("#posicion");

const contenedorJugadores = document.querySelector(
    "#contenedor-jugadores"
);

const inputBusqueda = document.querySelector("#busqueda");
const mensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");

// ========================================
// FUNCION PARA DETERMINAR CATEGORIA
// ========================================

function determinarCategoria(edad) {
    if (edad <= 12) {
        return "Infantil";
    } else if (edad <= 15) {
        return "Cadetes";
    } else if (edad <= 18) {
        return "Juvenil";
    } else {
        return "Adultos";
    }
}

// ========================================
// FUNCION PARA PROTEGER EL HTML
// ========================================

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caracter => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caracter];
    });
}

// ========================================
// FUNCION PARA MOSTRAR MENSAJES
// ========================================

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = "mensaje " + tipo;
}

// ========================================
// FUNCION PARA RENDERIZAR JUGADORES
// ========================================

function renderizarJugadores(lista) {

    // Limpiar el contenido anterior
    contenedorJugadores.innerHTML = "";

    // Actualizar contador
    contador.textContent =
        lista.length === 1
            ? "1 jugador"
            : lista.length + " jugadores";

    // Mostrar mensaje si no hay resultados
    if (lista.length === 0) {
        contenedorJugadores.innerHTML = `
            <p class="empty-message">
                No se encontraron jugadores.
            </p>
        `;
        return;
    }

    // Recorrer el array y generar las tarjetas
    lista.forEach(jugador => {

        contenedorJugadores.innerHTML += `
            <article class="player-card">
                <h3>${escaparHTML(jugador.nombre)}</h3>

                <p><strong>ID:</strong> ${jugador.id}</p>
                <p><strong>Edad:</strong> ${jugador.edad} años</p>
                <p><strong>Categoría:</strong> ${escaparHTML(jugador.categoria)}</p>
                <p><strong>Posición:</strong> ${escaparHTML(jugador.posicion)}</p>

                <button
                    class="btn btn-delete"
                    type="button"
                    data-id="${jugador.id}"
                >
                    Eliminar jugador
                </button>
            </article>
        `;
    });
}

// ========================================
// FUNCION PARA FILTRAR JUGADORES
// ========================================

function filtrarJugadores() {

    const textoBusqueda = inputBusqueda.value
        .trim()
        .toLowerCase();

    const jugadoresFiltrados = jugadoresAcademia.filter(
        jugador =>
            jugador.nombre.toLowerCase().includes(textoBusqueda)
    );

    renderizarJugadores(jugadoresFiltrados);
}

// ========================================
// EVENTO PARA AGREGAR JUGADORES
// ========================================

formulario.addEventListener("submit", function(evento) {

    // Evitar que se recargue la página
    evento.preventDefault();

    // Obtener los valores del formulario
    const nombre = inputNombre.value.trim();
    const edad = Number(inputEdad.value);
    const posicion = inputPosicion.value;

    // Validar los datos
    if (
        nombre === "" ||
        !Number.isInteger(edad) ||
        edad < 1 ||
        edad > 100 ||
        posicion === ""
    ) {
        mostrarMensaje(
            "Completá correctamente todos los campos.",
            "error"
        );
        return;
    }

    // Determinar la categoría
    const categoria = determinarCategoria(edad);

    // Crear nuevo objeto
    const nuevoJugador = new Jugador(
        siguienteId,
        nombre,
        edad,
        categoria,
        posicion
    );

    // Agregar jugador al array
    jugadoresAcademia.push(nuevoJugador);

    siguienteId++;

    // Limpiar formulario
    formulario.reset();

    // Limpiar búsqueda para mostrar al nuevo jugador
    inputBusqueda.value = "";

    // Actualizar la interfaz
    renderizarJugadores(jugadoresAcademia);

    // Mostrar confirmación
    mostrarMensaje(
        "¡" + nuevoJugador.nombre + " fue agregado correctamente!",
        "success"
    );

});

// ========================================
// EVENTO PARA ELIMINAR JUGADORES
// ========================================

contenedorJugadores.addEventListener("click", function(evento) {

    // Comprobar si se presionó un botón de eliminar
    if (evento.target.classList.contains("btn-delete")) {

        // Obtener el ID del jugador
        const idJugador = Number(evento.target.dataset.id);

        // Buscar el jugador antes de eliminarlo
        const jugadorEliminado = jugadoresAcademia.find(
            jugador => jugador.id === idJugador
        );

        // Filtrar el array y quitar el jugador seleccionado
        const indiceJugador = jugadoresAcademia.findIndex(
            jugador => jugador.id === idJugador
        );

        if (indiceJugador !== -1) {
            jugadoresAcademia.splice(indiceJugador, 1);

            // Actualizar la lista visible
            filtrarJugadores();

            // Mostrar confirmación
            mostrarMensaje(
                jugadorEliminado.nombre + " fue eliminado correctamente.",
                "success"
            );
        }
    }

});

// ========================================
// EVENTO DE TECLADO PARA BUSCAR
// ========================================

inputBusqueda.addEventListener("input", function() {

    // Filtrar automáticamente al escribir
    filtrarJugadores();

});

// ========================================
// INICIO DEL SIMULADOR
// ========================================

// Mostrar los jugadores iniciales
renderizarJugadores(jugadoresAcademia);
