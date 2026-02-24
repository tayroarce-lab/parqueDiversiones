const URL = "http://localhost:3001/atracciones";

// GET
async function getAtracciones() {
    try {
        const respuestaServidor = await fetch(URL);
        return await respuestaServidor.json();
    } catch (error) {
        console.error("Error al obtener las atracciones", error);
    }
}

// POST
async function postAtracciones(atraccion) {
    try {
        const respuesta = await fetch(URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(atraccion)
        });

        return await respuesta.json();
    } catch (error) {
        console.error("Error al crear la atraccion", error);
    }
}

// DELETE
async function deleteAtracciones(id) {
    try {
        const respuesta = await fetch(`${URL}/${id}`, {
            method: "DELETE"
        });

        return await respuesta.json();
    } catch (error) {
        console.error("Error al eliminar la atraccion", error);
    }
}

// PUT
async function patchAtracciones(id, atraccion) {
    try {
        const respuesta = await fetch(`${URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(atraccion)
        });

        return await respuesta.json();
    } catch (error) {
        console.error("Error al actualizar la atraccion", error);
    }
}

export { getAtracciones, postAtracciones, deleteAtracciones, patchAtracciones };
