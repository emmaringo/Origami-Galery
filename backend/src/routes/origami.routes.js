
const express = require("express");
const router = express.Router();

const {
    obtenerOrigamis,
    obtenerOrigami,
    crearOrigami,
    actualizarOrigami,
    eliminarOrigami
} = require("../controllers/origami.controller");


router.get("/", obtenerOrigamis);


router.get("/:id", obtenerOrigami);


router.post("/", crearOrigami);


router.put("/:id", actualizarOrigami);


router.delete("/:id", eliminarOrigami);

module.exports = router;
