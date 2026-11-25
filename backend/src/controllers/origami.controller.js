const prisma = require("../config/prisma");


const obtenerOrigamis = async (req, res) => {
    try {
        const origamis = await prisma.origami.findMany({
            include: {
                pasos: {
                    orderBy: {
                        numero: "asc"
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        res.json(origamis);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener los origamis"
        });
    }
};


const obtenerOrigami = async (req, res) => {
    try {
        const { id } = req.params;

        const origami = await prisma.origami.findUnique({
            where: {
                id: Number(req.params.id)
            },
            include: {
                pasos: {
                    orderBy: {
                        numero: "asc"
                    }
                }
            }
        });

        if (!origami) {
            return res.status(404).json({
                mensaje: "Origami no encontrado"
            });
        }

        res.json(origami);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener el origami"
        });
    }
};


const crearOrigami = async (req, res) => {
    try {
        const {
            nombre,
            categoria,
            dificultad,
            material,
            descripcion,
            imagenUrl
        } = req.body;

        if (!nombre || !categoria || !dificultad || !material || !descripcion) {
            return res.status(400).json({
                mensaje: "Todos los campos obligatorios deben completarse"
            });
        }

        const nuevoOrigami = await prisma.origami.create({
            data: {
                nombre,
                categoria,
                dificultad,
                material,
                descripcion,
                imagenUrl: imagenUrl || null
            }
        });

        res.status(201).json(nuevoOrigami);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al crear el origami"
        });
    }
};


const actualizarOrigami = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nombre,
            categoria,
            dificultad,
            material,
            descripcion,
            imagenUrl
        } = req.body;

        if (!nombre || !categoria || !dificultad || !material || !descripcion) {
            return res.status(400).json({
                mensaje: "Todos los campos obligatorios deben completarse"
            });
        }

        const origamiExistente = await prisma.origami.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!origamiExistente) {
            return res.status(404).json({
                mensaje: "Origami no encontrado"
            });
        }

        const origamiActualizado = await prisma.origami.update({
            where: {
                id: Number(id)
            },
            data: {
                nombre,
                categoria,
                dificultad,
                material,
                descripcion,
                imagenUrl: imagenUrl || null
            }
        });

        res.json(origamiActualizado);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar el origami"
        });
    }
};


const eliminarOrigami = async (req, res) => {
    try {
        const { id } = req.params;

        const origamiExistente = await prisma.origami.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!origamiExistente) {
            return res.status(404).json({
                mensaje: "Origami no encontrado"
            });
        }

        await prisma.origami.delete({
            where: {
                id: Number(id)
            }
        });

        res.json({
            mensaje: "Origami eliminado correctamente"
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar el origami"
        });
    }
};

module.exports = {
    obtenerOrigamis,
    obtenerOrigami,
    crearOrigami,
    actualizarOrigami,
    eliminarOrigami
};
