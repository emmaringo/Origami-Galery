
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import OrigamiCard from "./components/OrigamiCard";
import OrigamiForm from "./components/OrigamiForm";
import OrigamiDetail from "./components/OrigamiDetail";

import {
    obtenerOrigamis,
    crearOrigami,
    actualizarOrigami,
    eliminarOrigami
} from "./services/origamiService";

import "./App.css";

function App() {
    const [origamis, setOrigamis] = useState([]);
    const [origamiEditar, setOrigamiEditar] = useState(null);
    const [origamiSeleccionado, setOrigamiSeleccionado] = useState(null);

    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // Estados de búsqueda y filtros
    const [busqueda, setBusqueda] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
    const [dificultadSeleccionada, setDificultadSeleccionada] = useState("");

    // Obtener categorías disponibles
    const categorias = [
        ...new Set(origamis.map((origami) => origami.categoria))
    ];

    // Filtrar origamis
    const origamisFiltrados = origamis.filter((origami) => {
        const coincideNombre = origami.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideCategoria =
            categoriaSeleccionada === "" ||
            origami.categoria === categoriaSeleccionada;

        const coincideDificultad =
            dificultadSeleccionada === "" ||
            origami.dificultad === dificultadSeleccionada;

        return coincideNombre && coincideCategoria && coincideDificultad;
    });

    // Consultar los origamis
    const cargarOrigamis = async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerOrigamis();
            setOrigamis(datos);

        } catch (error) {
            setError(
                "No se pudieron cargar los origamis. Comprueba que el servidor esté funcionando."
            );
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarOrigamis();
    }, []);

    // Desplazarse hasta el detalle
    useEffect(() => {
        if (origamiSeleccionado) {
            document.getElementById("detalle-origami")?.scrollIntoView({
                behavior: "smooth"
            });
        }
    }, [origamiSeleccionado]);

    // Abrir instrucciones
    const verInstrucciones = (origami) => {
        setOrigamiSeleccionado(origami);
        setMensaje("");
        setError("");
    };

    // Regresar a la galería
    const volverGaleria = () => {
        setOrigamiSeleccionado(null);

        document.getElementById("galeria")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    // Registrar o actualizar
    const guardarOrigami = async (datos) => {
        try {
            setError("");
            setMensaje("");

            if (origamiEditar) {
                await actualizarOrigami(origamiEditar.id, datos);
                setMensaje("¡Origami actualizado correctamente!");
                setOrigamiEditar(null);
            } else {
                await crearOrigami(datos);
                setMensaje("¡Nuevo origami registrado correctamente!");
            }

            await cargarOrigamis();

        } catch (error) {
            setError(error.message || "No se pudo guardar el origami.");
        }
    };

    // Editar origami
    const editarOrigami = (origami) => {
        setOrigamiEditar(origami);
        setOrigamiSeleccionado(null);

        document.getElementById("agregar").scrollIntoView({
            behavior: "smooth"
        });
    };

    // Cancelar edición
    const cancelarEdicion = () => {
        setOrigamiEditar(null);
    };

    // Eliminar origami
    const borrarOrigami = async (id) => {
        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar este origami?"
        );

        if (!confirmar) return;

        try {
            setError("");
            setMensaje("");

            await eliminarOrigami(id);

            setMensaje("Origami eliminado correctamente.");
            setOrigamiSeleccionado(null);

            await cargarOrigamis();

            if (origamiEditar?.id === id) {
                setOrigamiEditar(null);
            }

        } catch (error) {
            setError(error.message || "No se pudo eliminar el origami.");
        }
    };

    return (
        <>
            <Navbar />

            <main>
                {/* Sección principal */}
                <section className="hero" id="inicio">
                    <div className="hero-content">
                        <span className="hero-label">
                            EL ARTE DE DOBLAR PAPEL
                        </span>

                        <h1>
                            Pequeños pliegues,
                            <br />
                            <span>grandes creaciones.</span>
                        </h1>

                        <p>
                            Descubre el maravilloso mundo del origami,
                            donde una simple hoja de papel puede convertirse
                            en una obra de arte.
                        </p>

                        <a href="#galeria" className="btn-hero">
                            Explorar galería →
                        </a>
                    </div>

                    <div className="hero-decoration">
                        <div className="hero-symbol">折</div>
                        <span>CREATIVIDAD SIN LÍMITES</span>
                    </div>
                </section>

                {/* Galería */}
                <section className="gallery-section" id="galeria">
                    <div className="section-heading">
                        <div>
                            <span className="section-label">
                                NUESTRA COLECCIÓN
                            </span>

                            <h2>Galería de origamis</h2>

                            <p>
                                Cada figura cuenta una historia hecha de papel.
                            </p>
                        </div>

                        <div className="origami-counter">
                            <strong>{origamis.length}</strong>
                            <span>Figuras registradas</span>
                        </div>
                    </div>

                    {/* Mensajes */}
                    {mensaje && (
                        <div className="message success-message">
                            {mensaje}
                        </div>
                    )}

                    {error && (
                        <div className="message error-message">
                            {error}
                        </div>
                    )}

                    {/* Búsqueda y filtros */}
                    {!cargando && origamis.length > 0 && (
                        <div className="gallery-filters">
                            <input
                                type="text"
                                placeholder="Buscar una figura..."
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />

                            <select
                                value={categoriaSeleccionada}
                                onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                            >
                                <option value="">Todas las categorías</option>

                                {categorias.map((categoria) => (
                                    <option key={categoria} value={categoria}>
                                        {categoria}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={dificultadSeleccionada}
                                onChange={(e) => setDificultadSeleccionada(e.target.value)}
                            >
                                <option value="">Todas las dificultades</option>
                                <option value="Fácil">Fácil</option>
                                <option value="Intermedia">Intermedia</option>
                                <option value="Avanzada">Avanzada</option>
                                <option value="Difícil">Difícil</option>
                            </select>
                        </div>
                    )}

                    {/* Resultados */}
                    {cargando ? (
                        <div className="empty-state">
                            Cargando galería...
                        </div>
                    ) : origamis.length === 0 ? (
                        <div className="empty-state">
                            <span className="empty-symbol">折</span>
                            <h3>Aún no hay figuras</h3>
                            <p>
                                Sé el primero en agregar una creación
                                a nuestra galería.
                            </p>
                        </div>
                    ) : origamisFiltrados.length === 0 ? (
                        <div className="empty-state">
                            <h3>No encontramos figuras</h3>
                            <p>
                                Prueba con otra búsqueda o cambia los filtros.
                            </p>
                        </div>
                    ) : (
                        <div className="origami-grid">
                            {origamisFiltrados.map((origami) => (
                                <OrigamiCard
                                    key={origami.id}
                                    origami={origami}
                                    onEditar={editarOrigami}
                                    onEliminar={borrarOrigami}
                                    onVerInstrucciones={verInstrucciones}
                                />
                            ))}
                        </div>
                    )}
                </section>

                {/* Detalle del origami */}
                {origamiSeleccionado && (
                    <OrigamiDetail
                        origami={origamiSeleccionado}
                        onVolver={volverGaleria}
                    />
                )}

                {/* Formulario de registro */}
                <section className="form-section" id="agregar">
                    <div className="form-intro">
                        <span className="section-label">
                            COMPARTE TU CREATIVIDAD
                        </span>

                        <h2>
                            {origamiEditar
                                ? "Editar figura"
                                : "Agrega una creación"}
                        </h2>

                        <p>
                            Comparte una nueva figura de origami
                            con nuestra colección.
                        </p>
                    </div>

                    <div className="form-container">
                        <OrigamiForm
                            origamiEditar={origamiEditar}
                            onGuardar={guardarOrigami}
                            onCancelar={cancelarEdicion}
                        />
                    </div>
                </section>
            </main>

            {/* Pie de página */}
            <footer className="footer">
                <div className="footer-logo">
                    折 Origami Gallery
                </div>

                <p>
                    El arte de transformar papel en creatividad.
                </p>

                <span>© 2026 Origami Gallery</span>
            </footer>
        </>
    );
}

export default App;
