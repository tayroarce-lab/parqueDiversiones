import { postAtracciones, getAtracciones, deleteAtracciones, patchAtracciones } from "../server/serviceAtracciones.js";

const nombreAtraccion = document.getElementById("nombreAtraccion");
const categoriaAtraccion = document.getElementById("categoriaAtraccion");
const estadoAtraccion = document.getElementById("estadoAtraccion");
const alturaMinima = document.getElementById("alturaMinima");
const promedioEspera = document.getElementById("promedioEspera");
const btnAgregarAtraccion = document.getElementById("btnAgregarAtraccion");
const renderAtracciones = document.getElementById("renderAtracciones");

// Lógica de la Navbar (Mobile Toggle)
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const icon = navToggle.querySelector("i");
        if (navMenu.classList.contains("active")) {
            icon.classList.replace("fa-bars", "fa-xmark");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
        }
    });
}

// Mapas para mostrar textos legibles al usuario
const mapaCategoria = {
    "infantil": "🧒 Infantil",
    "familiar": "👨‍👩‍👧‍👦 Familiar",
    "extrema": "⚡ Extrema",
    "acuatica": "💧 Acuática",
    "otro": "🎯 Otro"
};

const mapaEstado = {
    "activa": "✅ Activa",
    "enMantenimiento": "🔧 En mantenimiento",
    "fueraDeServicio": "❌ Fuera de servicio"
};

// Clase CSS según el estado (ahora en camelCase)
const claseEstado = {
    "activa": "estadoActiva",
    "enMantenimiento": "estadoMantenimiento",
    "fueraDeServicio": "estadoFuera"
};

// Imágenes temáticas por categoría
const imagenCategoria = {
    "infantil": "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=400&h=200&fit=crop&auto=format",
    "familiar": "https://images.unsplash.com/photo-1570498839593-e565b39455fc?w=400&h=200&fit=crop&auto=format",
    "extrema": "https://images.unsplash.com/photo-1536768139911-e290a59011e4?w=400&h=200&fit=crop&auto=format",
    "acuatica": "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=400&h=200&fit=crop&auto=format",
    "otro": "https://images.unsplash.com/photo-1501436513145-30f24e19fcc8?w=400&h=200&fit=crop&auto=format"
};

// Iconos por categoría para las tarjetas
const iconoCategoria = {
    "infantil": "fa-solid fa-child",
    "familiar": "fa-solid fa-people-group",
    "extrema": "fa-solid fa-bolt",
    "acuatica": "fa-solid fa-water",
    "otro": "fa-solid fa-star"
};

// Función para limpiar los campos del formulario
function limpiarFormulario() {
    nombreAtraccion.value = "";
    categoriaAtraccion.value = "infantil";
    estadoAtraccion.value = "activa";
    alturaMinima.value = "";
    promedioEspera.value = "";
}

// SweetAlert personalizado con tema del parque (Cambiado de Toast a toast)
const toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
    showClass: {
        popup: "animate__animated animate__fadeInRight"
    },
    hideClass: {
        popup: "animate__animated animate__fadeOutRight"
    }
});

// POST - Agregar atracción
btnAgregarAtraccion.addEventListener("click", async function () {
    if (nombreAtraccion.value.trim() === "" || alturaMinima.value.trim() === "" || promedioEspera.value.trim() === "") {
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Por favor completá todos los campos antes de agregar la atracción.",
            confirmButtonColor: "#6366f1",
            background: "#ffffff",
            showClass: { popup: "animate__animated animate__shakeX" }
        });
        return;
    }

    const valorAtraccion = {
        nombreAtraccion: nombreAtraccion.value.trim(),
        categoriaAtraccion: categoriaAtraccion.value,
        estadoAtraccion: estadoAtraccion.value,
        alturaMinima: alturaMinima.value.trim(),
        promedioEspera: promedioEspera.value.trim()
    };

    const atraccionGuardada = await postAtracciones(valorAtraccion);
    console.log(atraccionGuardada);

    toast.fire({
        icon: "success",
        title: "¡Atracción agregada!",
        text: `"${valorAtraccion.nombreAtraccion}" se registró exitosamente.`
    });

    limpiarFormulario();
    renderAtracciones.innerHTML = "";
    mostrarAtracciones();
});

// GET - Mostrar atracciones
mostrarAtracciones();

async function mostrarAtracciones() {
    const atraccionesObtenidas = await getAtracciones();

    if (!atraccionesObtenidas || atraccionesObtenidas.length === 0) {
        renderAtracciones.innerHTML = `
            <div class="mensajeVacio">
                <i class="fa-solid fa-ghost fa-3x"></i>
                <p>No hay atracciones registradas aún.</p>
                <p class="mensajeVacioSub">¡Agregá la primera atracción del parque!</p>
            </div>`;
        return;
    }

    for (let index = 0; index < atraccionesObtenidas.length; index++) {
        const atraccion = atraccionesObtenidas[index];
        const categoria = atraccion.categoriaAtraccion;

        const divIndividual = document.createElement("div");
        divIndividual.className = "tarjetaAtraccion";

        // Imagen de la tarjeta
        const imgTarjeta = document.createElement("div");
        imgTarjeta.className = "tarjetaImagen";
        imgTarjeta.style.backgroundImage = `url('${imagenCategoria[categoria] || imagenCategoria["otro"]}')`;

        const badgeCategoria = document.createElement("span");
        badgeCategoria.className = "tarjetaBadge";
        badgeCategoria.innerHTML = `<i class="${iconoCategoria[categoria] || iconoCategoria["otro"]}"></i> ${mapaCategoria[categoria] || categoria}`;
        imgTarjeta.appendChild(badgeCategoria);

        // Contenido
        const divContenido = document.createElement("div");
        divContenido.className = "tarjetaContenido";

        const nombreEl = document.createElement("h3");
        nombreEl.className = "tarjetaNombre";
        nombreEl.textContent = atraccion.nombreAtraccion;

        const estadoEl = document.createElement("span");
        estadoEl.className = `tarjetaEstadoBadge ${claseEstado[atraccion.estadoAtraccion] || ""}`;
        estadoEl.textContent = mapaEstado[atraccion.estadoAtraccion] || atraccion.estadoAtraccion;

        const divDetalles = document.createElement("div");
        divDetalles.className = "tarjetaDetalles";
        divDetalles.innerHTML = `
            <div class="detalleItem">
                <i class="fa-solid fa-ruler-vertical"></i>
                <span>${atraccion.alturaMinima} m</span>
            </div>
            <div class="detalleItem">
                <i class="fa-solid fa-clock"></i>
                <span>${atraccion.promedioEspera} min</span>
            </div>
        `;

        // Botones
        const divBotones = document.createElement("div");
        divBotones.className = "tarjetaBotones";

        const btnEditar = document.createElement("button");
        btnEditar.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Editar';
        btnEditar.className = "btnEditar";

        const btnEliminar = document.createElement("button");
        btnEliminar.innerHTML = '<i class="fa-solid fa-trash-can"></i> Eliminar';
        btnEliminar.className = "btnEliminar";

        divBotones.appendChild(btnEditar);
        divBotones.appendChild(btnEliminar);

        divContenido.appendChild(nombreEl);
        divContenido.appendChild(estadoEl);
        divContenido.appendChild(divDetalles);
        divContenido.appendChild(divBotones);

        divIndividual.appendChild(imgTarjeta);
        divIndividual.appendChild(divContenido);
        renderAtracciones.appendChild(divIndividual);

        // DELETE con SweetAlert
        btnEliminar.addEventListener("click", function () {
            Swal.fire({
                title: "¿Eliminar atracción?",
                html: `Se eliminará <strong>"${atraccion.nombreAtraccion}"</strong> permanentemente.`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#ef4444",
                cancelButtonColor: "#94a3b8",
                confirmButtonText: '<i class="fa-solid fa-trash"></i> Sí, eliminar',
                cancelButtonText: "Cancelar"
            }).then((resultado) => {
                if (resultado.isConfirmed) {
                    eliminarAtracciones(atraccion.id, atraccion.nombreAtraccion);
                }
            });
        });

        // EDIT
        let editando = false;
        btnEditar.addEventListener("click", function () {
            if (editando) return;
            editando = true;

            const divEdicion = document.createElement("div");
            divEdicion.className = "contenedorEdicion";

            divEdicion.innerHTML = `
                <p class="edicionTitulo"><i class="fa-solid fa-pen"></i> Editando atracción</p>
            `;

            const campos = [
                { placeholder: atraccion.nombreAtraccion, icono: "fa-tag", label: "Nombre" },
                { placeholder: atraccion.categoriaAtraccion, icono: "fa-layer-group", label: "Categoría" },
                { placeholder: atraccion.estadoAtraccion, icono: "fa-circle-info", label: "Estado" },
                { placeholder: atraccion.alturaMinima, icono: "fa-ruler-vertical", label: "Altura mín." },
                { placeholder: atraccion.promedioEspera, icono: "fa-clock", label: "Espera (min)" }
            ];

            const inputs = [];
            campos.forEach(campo => {
                const wrapper = document.createElement("div");
                wrapper.className = "edicionCampo";

                const label = document.createElement("label");
                label.innerHTML = `<i class="fa-solid ${campo.icono}"></i> ${campo.label}`;
                label.className = "edicionLabel";

                const input = document.createElement("input");
                input.placeholder = campo.placeholder;
                input.className = "inputEdicion";

                wrapper.appendChild(label);
                wrapper.appendChild(input);
                divEdicion.appendChild(wrapper);
                inputs.push(input);
            });

            const divBotonesEdicion = document.createElement("div");
            divBotonesEdicion.className = "botonesEdicion";

            const btnGuardar = document.createElement("button");
            btnGuardar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Guardar';
            btnGuardar.className = "btnGuardar";

            const btnCancelar = document.createElement("button");
            btnCancelar.innerHTML = '<i class="fa-solid fa-xmark"></i> Cancelar';
            btnCancelar.className = "btnCancelar";

            divBotonesEdicion.appendChild(btnGuardar);
            divBotonesEdicion.appendChild(btnCancelar);
            divEdicion.appendChild(divBotonesEdicion);

            divIndividual.appendChild(divEdicion);

            // Cancelar
            btnCancelar.addEventListener("click", function () {
                divEdicion.remove();
                editando = false;
            });

            // Guardar
            btnGuardar.addEventListener("click", async function () {
                await actualizarAtracciones(
                    atraccion.id,
                    inputs[0].value.trim() || atraccion.nombreAtraccion,
                    inputs[1].value.trim() || atraccion.categoriaAtraccion,
                    inputs[2].value.trim() || atraccion.estadoAtraccion,
                    inputs[3].value.trim() || atraccion.alturaMinima,
                    inputs[4].value.trim() || atraccion.promedioEspera
                );
            });
        });
    }
}

// DELETE
async function eliminarAtracciones(id, nombre) {
    const atraccionEliminada = await deleteAtracciones(id);
    console.log(atraccionEliminada);
    renderAtracciones.innerHTML = "";

    toast.fire({
        icon: "success",
        title: "Atracción eliminada",
        text: `"${nombre}" fue eliminada del parque.`
    });

    mostrarAtracciones();
}

// PATCH
async function actualizarAtracciones(id, nombre, categoria, estado, altura, promedio) {
    const valorAtraccion = {
        nombreAtraccion: nombre,
        categoriaAtraccion: categoria,
        estadoAtraccion: estado,
        alturaMinima: altura,
        promedioEspera: promedio
    };
    const atraccionActualizada = await patchAtracciones(id, valorAtraccion);
    console.log(atraccionActualizada);

    Swal.fire({
        icon: "success",
        title: "¡Actualización exitosa!",
        html: `<strong>"${nombre}"</strong> se actualizó correctamente.`,
        confirmButtonColor: "#6366f1"
    });

    renderAtracciones.innerHTML = "";
    mostrarAtracciones();
}