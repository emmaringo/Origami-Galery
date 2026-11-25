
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

function OrigamiDetail({ origami, onVolver }) {
    if (!origami) return null;

    const imagen = origami.imagenUrl || imagenesOrigami[origami.nombre];

    const tutorialUrl = origami.tutorialSlug
        ? `https://orikatado.com/?embed#/${origami.tutorialSlug}/1`
        : null;

    return (
        <section className="detail-section" id="detalle-origami">
            <button className="btn-back" onClick={onVolver}>
                ← Volver a la galería
            </button>

            <div className="detail-header">
                <div className="detail-information">
                    <span className="section-label">
                        EXPLORANDO NUESTRA COLECCIÓN
                    </span>

                    <h2>{origami.nombre}</h2>

                    <p>{origami.descripcion}</p>

                    <div className="detail-metadata">
                        <span>{origami.categoria}</span>
                        <span>{origami.dificultad}</span>
                        <span>{origami.tiempoMinutos} minutos</span>
                    </div>
                </div>

                <div className="detail-main-image">
                    {imagen ? (
                        <img
                            src={imagen}
                            alt={origami.nombre}
                        />
                    ) : (
                        <div className="image-placeholder">折</div>
                    )}
                </div>
            </div>

            <div className="detail-materials">
                <h3>Sobre esta figura</h3>

                <p>
                    <strong>Material necesario:</strong>{" "}
                    {origami.material}
                </p>

                <p>
                    <strong>Tiempo estimado:</strong>{" "}
                    {origami.tiempoMinutos} minutos
                </p>

                <p>
                    <strong>Nivel de dificultad:</strong>{" "}
                    {origami.dificultad}
                </p>
            </div>

            <div className="tutorial-container">
                <div className="tutorial-heading">
                    <span className="section-label">
                        APRENDE A CREARLA
                    </span>

                    <h3>Construye tu propia figura</h3>

                    <p>
                        Sigue el tutorial interactivo y descubre
                        cómo transformar una hoja de papel en
                        esta figura de origami.
                    </p>
                </div>

                {tutorialUrl ? (
                    <div className="tutorial-frame-container">
                        <iframe
                            key={origami.tutorialSlug}
                            src={tutorialUrl}
                            title={`Tutorial de origami: ${origami.nombre}`}
                            className="tutorial-frame"
                            loading="lazy"
                            allowFullScreen
                        />
                    </div>
                ) : (
                    <p className="empty-state">
                        Este tutorial todavía no está disponible.
                    </p>
                )}

                <p className="tutorial-credit">
                    Tutorial interactivo proporcionado por{" "}
                    <a
                        href="https://orikatado.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Orikata
                    </a>.
                </p>
            </div>
        </section>
    );
}

export default OrigamiDetail;
