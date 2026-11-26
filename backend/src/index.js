
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const origamiRoutes = require("./routes/origami.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Dominios autorizados para acceder a la API
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Origen no permitido por CORS"));
    }
}));

app.use(express.json());

// Ruta para comprobar el estado del servidor
app.get("/api/salud", (req, res) => {
    res.json({
        mensaje: "API de Origami Gallery funcionando correctamente"
    });
});

// Rutas de origamis
app.use("/api/origamis", origamiRoutes);

// Ruta para direcciones inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
