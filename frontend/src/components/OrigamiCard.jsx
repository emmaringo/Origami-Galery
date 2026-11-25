
const imagenesOrigami = {
    "Cara de conejo": "/images/origamis/conejo/conejo.png",
    "Pingüino": "/images/origamis/pinguino/pinguino.png",
    "Cara de zorro": "/images/origamis/zorro/zorro.png",
    "Cisne": "/images/origamis/cisne/cisne.png",
    "Ballena": "/images/origamis/ballena/ballena.png",
    "Cara de gato": "/images/origamis/gato/gato.png",
    "Avión de papel": "/images/origamis/avion/avion.png",
    "Barco de papel": "/images/origamis/barco/barco.png",
    "Pato": "/images/origamis/pato/pato.png",
    "Grulla japonesa": "/images/origamis/grulla/grulla.png"
};

function OrigamiCard({
    origami,
    onEditar,
    onEliminar,
    onVerInstrucciones
}) {
    const imagen = origami.imagenUrl || imagenesOrigami[origami.nombre];

    return (
        <article className="origami-card">
            <div className="card-image">
                {imagen ? (
                    <img
                        src={imagen}
                        alt={origami.nombre}
                        loading="lazy"
                    />
                ) : (
                    <div className="image-placeholder">
                        <span>折</span>
                        <small>Próximamente</small>
                    </div>
                )}

                <span className="difficulty">
                    {origami.dificultad}
                </span>
            </div>

            <div className="card-content">
                <span className="category">
                    {origami.categoria}
                </span>

                <h3>{origami.nombre}</h3>

                <p className="card-description">
                    {origami.descripcion}
                </p>

                <div className="card-information">
                    <span>
                        <strong>Material:</strong> {origami.material}
                    </span>

                    <span>
                        <strong>Elaboración:</strong> {origami.tiempoMinutos} min
                    </span>
                </div>

                <div className="card-actions">
                    <button
                        className="btn-instructions"
                        onClick={() => onVerInstrucciones(origami)}
                    >
                        Explorar figura →
                    </button>

                    <div className="card-admin-actions">
                        <button
                            className="btn-edit"
                            onClick={() => onEditar(origami)}
                        >
                            Editar
                        </button>

                        <button
                            className="btn-delete"
                            onClick={() => onEliminar(origami.id)}
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default OrigamiCard;
