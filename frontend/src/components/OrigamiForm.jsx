import { useEffect, useState } from "react";

const formularioInicial = {
    nombre: "",
    categoria: "",
    dificultad: "Fácil",
    material: "",
    descripcion: "",
    imagenUrl: ""
};

function OrigamiForm({ origamiEditar, onGuardar, onCancelar }) {
    const [formulario, setFormulario] = useState(formularioInicial);

    useEffect(() => {
        if (origamiEditar) {
            setFormulario({
                nombre: origamiEditar.nombre,
                categoria: origamiEditar.categoria,
                dificultad: origamiEditar.dificultad,
                material: origamiEditar.material,
                descripcion: origamiEditar.descripcion,
                imagenUrl: origamiEditar.imagenUrl || ""
            });
        } else {
            setFormulario(formularioInicial);
        }
    }, [origamiEditar]);

    const manejarCambio = (e) => {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    const manejarEnvio = (e) => {
        e.preventDefault();
        onGuardar(formulario);
    };

    return (
        <form className="origami-form" onSubmit={manejarEnvio}>
            <div className="form-group">
                <label>Nombre de la figura *</label>
                <input
                    type="text"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    placeholder="Ej. Grulla japonesa"
                    required
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Categoría *</label>
                    <select
                        name="categoria"
                        value={formulario.categoria}
                        onChange={manejarCambio}
                        required
                    >
                        <option value="">Seleccionar</option>
                        <option value="Animales">Animales</option>
                        <option value="Flores">Flores</option>
                        <option value="Objetos">Objetos</option>
                        <option value="Decoración">Decoración</option>
                        <option value="Otros">Otros</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Dificultad *</label>
                    <select
                        name="dificultad"
                        value={formulario.dificultad}
                        onChange={manejarCambio}
                    >
                        <option value="Fácil">Fácil</option>
                        <option value="Intermedia">Intermedia</option>
                        <option value="Difícil">Difícil</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label>Material *</label>
                <input
                    type="text"
                    name="material"
                    value={formulario.material}
                    onChange={manejarCambio}
                    placeholder="Ej. Papel cuadrado"
                    required
                />
            </div>

            <div className="form-group">
                <label>Descripción *</label>
                <textarea
                    name="descripcion"
                    value={formulario.descripcion}
                    onChange={manejarCambio}
                    placeholder="Describe esta figura..."
                    rows="3"
                    required
                />
            </div>

            <div className="form-group">
                <label>URL de la imagen</label>
                <input
                    type="url"
                    name="imagenUrl"
                    value={formulario.imagenUrl}
                    onChange={manejarCambio}
                    placeholder="https://ejemplo.com/imagen.jpg"
                />
            </div>

            <div className="form-buttons">
                <button type="submit" className="btn-submit">
                    {origamiEditar ? "Guardar cambios" : "Registrar origami"}
                </button>

                {origamiEditar && (
                    <button
                        type="button"
                        className="btn-cancel"
                        onClick={onCancelar}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}

export default OrigamiForm;
