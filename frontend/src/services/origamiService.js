const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/origamis";

// Obtener todos los origamis
export const obtenerOrigamis = async () => {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
        throw new Error("Error al obtener los origamis");
    }

    return await respuesta.json();
};

// Obtener un origami por ID
export const obtenerOrigami = async (id) => {
    const respuesta = await fetch(`${API_URL}/${id}`);

    if (!respuesta.ok) {
        throw new Error("Error al obtener el origami");
    }

    return await respuesta.json();
};

// Crear un origami
export const crearOrigami = async (datos) => {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });

    if (!respuesta.ok) {
        throw new Error("Error al crear el origami");
    }

    return await respuesta.json();
};

// Actualizar un origami
export const actualizarOrigami = async (id, datos) => {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });

    if (!respuesta.ok) {
        throw new Error("Error al actualizar el origami");
    }

    return await respuesta.json();
};

// Eliminar un origami
export const eliminarOrigami = async (id) => {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!respuesta.ok) {
        throw new Error("Error al eliminar el origami");
    }

    return await respuesta.json();
};
