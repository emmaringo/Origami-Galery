
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const origamiRoutes = require("./routes/origami.routes");

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


app.get("/api/salud", (req, res) => {
    res.json({
        mensaje: "API de Origami Gallery funcionando correctamente"
    });
});


app.use("/api/origamis", origamiRoutes);


app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});


app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
