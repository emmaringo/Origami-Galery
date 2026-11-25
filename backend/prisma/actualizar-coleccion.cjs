
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const coleccion = [
    {
        id: 1,
        nombre: "Grulla japonesa",
        categoria: "Animales",
        dificultad: "Intermedia",
        material: "Papel cuadrado",
        descripcion: "Una figura tradicional japonesa de origami, reconocida por sus alas extendidas y su elegante silueta.",
        tutorialSlug: "crane",
        tiempoMinutos: 10
    },
    {
        id: 2,
        nombre: "Pato",
        categoria: "Animales",
        dificultad: "Intermedia",
        material: "Papel cuadrado",
        descripcion: "Una figura tradicional de origami que representa un pato mediante una secuencia de pliegues.",
        tutorialSlug: "duck",
        tiempoMinutos: 10
    },
    {
        id: 3,
        nombre: "Barco de papel",
        categoria: "Objetos",
        dificultad: "Intermedia",
        material: "Papel rectangular",
        descripcion: "Un barco tradicional de papel que puede mantenerse sobre el agua.",
        tutorialSlug: "boat",
        tiempoMinutos: 7
    },
    {
        id: 4,
        nombre: "Avión de papel",
        categoria: "Objetos",
        dificultad: "Fácil",
        material: "Papel rectangular",
        descripcion: "Un avión de papel clásico construido mediante una secuencia de pliegues.",
        tutorialSlug: "paper-airplane",
        tiempoMinutos: 5
    },
    {
        id: 5,
        nombre: "Cara de gato",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una cara de gato elaborada mediante pliegues sencillos que forman sus orejas y su rostro.",
        tutorialSlug: "cat-face",
        tiempoMinutos: 5
    },
    {
        id: 6,
        nombre: "Ballena",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una figura de origami inspirada en la silueta de una ballena.",
        tutorialSlug: "whale",
        tiempoMinutos: 5
    },
    {
        id: 7,
        nombre: "Cisne",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una figura elegante de origami que representa un cisne.",
        tutorialSlug: "swan",
        tiempoMinutos: 6
    },
    {
        id: 8,
        nombre: "Cara de zorro",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una cara de zorro de origami con orejas puntiagudas.",
        tutorialSlug: "fox-face",
        tiempoMinutos: 5
    },
    {
        id: 9,
        nombre: "Pingüino",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una figura de origami que representa un pingüino.",
        tutorialSlug: "penguin",
        tiempoMinutos: 5
    },
    {
        id: 10,
        nombre: "Cara de conejo",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una cara de conejo de origami con sus características orejas largas.",
        tutorialSlug: "rabbit-face",
        tiempoMinutos: 5
    }
];

async function actualizarColeccion() {
    await prisma.$transaction(async (tx) => {
        for (const figura of coleccion) {
            const { id, ...datos } = figura;

            await tx.origami.update({
                where: { id },
                data: datos
            });
        }
    });

    console.log("\nColección actualizada correctamente.\n");

    const figuras = await prisma.origami.findMany({
        orderBy: { id: "asc" },
        select: {
            id: true,
            nombre: true,
            dificultad: true,
            tutorialSlug: true
        }
    });

    console.table(figuras);
}

actualizarColeccion()
    .catch((error) => {
        console.error("Error al actualizar la colección:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
