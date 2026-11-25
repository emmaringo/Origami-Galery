
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const origamis = [
    {
        nombre: "Grulla japonesa",
        categoria: "Animales",
        dificultad: "Intermedia",
        material: "Papel cuadrado",
        descripcion: "Una de las figuras más tradicionales del origami japonés, símbolo de paz y buena fortuna.",
        tiempoMinutos: 15,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada con una de sus puntas hacia ti."],
            ["Formar el triángulo", "Dobla el papel por la mitad en diagonal y desdóblalo. Repite en la otra diagonal."],
            ["Crear la base", "Junta los pliegues para formar una base cuadrada con las puntas abiertas hacia abajo."],
            ["Levantar las puntas", "Dobla los lados inferiores hacia el centro y repite por ambos lados."],
            ["Formar el cuello y la cola", "Abre las solapas y levanta las dos puntas delgadas hacia arriba."],
            ["Terminar la grulla", "Dobla una punta para formar la cabeza y abre suavemente las alas."]
        ]
    },
    {
        nombre: "Rana saltarina",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel rectangular",
        descripcion: "Una rana de papel que puede saltar al presionar su parte trasera.",
        tiempoMinutos: 10,
        pasos: [
            ["Preparar el papel", "Utiliza una hoja rectangular y colócala horizontalmente."],
            ["Formar los pliegues", "Dobla las esquinas superiores hacia el centro para marcar dos diagonales."],
            ["Crear la cabeza", "Lleva los bordes superiores hacia el centro y aplana la figura."],
            ["Formar el cuerpo", "Dobla los lados hacia el centro y después dobla la parte inferior hacia arriba."],
            ["Crear las patas", "Dobla la parte inferior hacia atrás en forma de acordeón."],
            ["Terminar la rana", "Aplana los pliegues y presiona la parte trasera para hacerla saltar."]
        ]
    },
    {
        nombre: "Barco de papel",
        categoria: "Objetos",
        dificultad: "Fácil",
        material: "Papel rectangular",
        descripcion: "Un barco clásico de papel, sencillo de realizar y perfecto para principiantes.",
        tiempoMinutos: 5,
        pasos: [
            ["Preparar el papel", "Coloca una hoja rectangular en posición vertical."],
            ["Doblar por la mitad", "Dobla la hoja por la mitad de arriba hacia abajo."],
            ["Formar el techo", "Dobla las dos esquinas superiores hacia el centro."],
            ["Crear la base", "Dobla las solapas inferiores hacia arriba por ambos lados."],
            ["Abrir el cuadrado", "Separa la base y junta las esquinas opuestas para formar un cuadrado."],
            ["Terminar el barco", "Dobla las puntas inferiores hacia arriba, abre nuevamente y separa los extremos."]
        ]
    },
    {
        nombre: "Avión de papel",
        categoria: "Objetos",
        dificultad: "Fácil",
        material: "Papel rectangular",
        descripcion: "Un avión de papel tradicional diseñado para planear por el aire.",
        tiempoMinutos: 5,
        pasos: [
            ["Preparar la hoja", "Coloca una hoja rectangular en posición vertical."],
            ["Marcar el centro", "Dobla la hoja por la mitad a lo largo y vuelve a abrirla."],
            ["Formar la punta", "Dobla las dos esquinas superiores hacia la línea central."],
            ["Reforzar el frente", "Vuelve a doblar los bordes inclinados hacia el centro."],
            ["Formar las alas", "Dobla el avión por la mitad siguiendo el pliegue central."],
            ["Terminar el avión", "Dobla ambos lados hacia abajo para formar las alas."]
        ]
    },
    {
        nombre: "Mariposa",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una mariposa decorativa con alas simétricas y pliegues sencillos.",
        tiempoMinutos: 10,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada frente a ti."],
            ["Marcar las diagonales", "Dobla por ambas diagonales y desdobla."],
            ["Formar el triángulo", "Junta los pliegues para obtener un triángulo doble."],
            ["Crear las alas superiores", "Dobla las dos puntas superiores hacia arriba."],
            ["Formar el cuerpo", "Gira la figura y dobla la punta inferior hacia arriba."],
            ["Terminar la mariposa", "Dobla ligeramente el cuerpo para dar volumen a las alas."]
        ]
    },
    {
        nombre: "Corazón",
        categoria: "Decoración",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Un corazón de papel ideal para tarjetas, regalos y decoraciones.",
        tiempoMinutos: 8,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada con una punta hacia arriba."],
            ["Marcar el centro", "Dobla por la mitad horizontalmente y desdobla."],
            ["Formar la punta", "Lleva la punta inferior hasta la línea central."],
            ["Crear los lados", "Dobla los bordes laterales hacia el centro."],
            ["Formar la parte superior", "Dobla las dos esquinas superiores hacia atrás."],
            ["Terminar el corazón", "Redondea las puntas superiores con pequeños pliegues hacia atrás."]
        ]
    },
    {
        nombre: "Flor de loto",
        categoria: "Naturaleza",
        dificultad: "Avanzada",
        material: "Papel cuadrado",
        descripcion: "Una flor decorativa inspirada en el loto, formada por varias capas de pétalos.",
        tiempoMinutos: 25,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada con el lado de color hacia abajo."],
            ["Marcar el centro", "Dobla las cuatro esquinas hacia el centro."],
            ["Repetir los pliegues", "Vuelve a doblar las cuatro esquinas hacia el centro."],
            ["Crear una nueva base", "Gira la figura y dobla nuevamente las esquinas hacia el centro."],
            ["Formar los pétalos", "Sujeta el centro y extrae cuidadosamente las puntas de la parte posterior."],
            ["Terminar la flor", "Levanta las demás capas para formar los pétalos del loto."]
        ]
    },
    {
        nombre: "Zorro",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Una simpática cabeza de zorro con orejas puntiagudas.",
        tiempoMinutos: 8,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada en forma de rombo."],
            ["Formar el triángulo", "Dobla la hoja por la mitad uniendo las puntas superior e inferior."],
            ["Crear las orejas", "Dobla las dos esquinas laterales hacia arriba para formar las orejas."],
            ["Formar la cara", "Dobla la punta inferior ligeramente hacia arriba."],
            ["Terminar el zorro", "Gira la figura y dibuja los ojos, la nariz y los detalles de la cara."]
        ]
    },
    {
        nombre: "Pez",
        categoria: "Animales",
        dificultad: "Fácil",
        material: "Papel cuadrado",
        descripcion: "Un pequeño pez de papel con cola y aletas, ideal para principiantes.",
        tiempoMinutos: 8,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada frente a ti."],
            ["Marcar el centro", "Dobla la hoja por la mitad en diagonal y desdobla."],
            ["Formar el cuerpo", "Lleva dos esquinas opuestas hacia la línea central."],
            ["Crear la cola", "Dobla la punta inferior hacia arriba para formar la cola."],
            ["Terminar el pez", "Gira la figura y añade un ojo y detalles decorativos."]
        ]
    },
    {
        nombre: "Conejo",
        categoria: "Animales",
        dificultad: "Intermedia",
        material: "Papel cuadrado",
        descripcion: "Un conejo de papel con orejas largas y una forma sencilla de reconocer.",
        tiempoMinutos: 15,
        pasos: [
            ["Preparar el papel", "Coloca una hoja cuadrada con una punta hacia ti."],
            ["Formar el triángulo", "Dobla por la mitad en diagonal."],
            ["Crear las orejas", "Dobla las dos esquinas inferiores hacia arriba dejando espacio entre ellas."],
            ["Formar la cabeza", "Dobla la punta superior hacia abajo para crear la cara."],
            ["Crear la base", "Dobla las puntas laterales hacia atrás para dar forma al cuerpo."],
            ["Terminar el conejo", "Gira la figura y dibuja los ojos y la nariz."]
        ]
    }
];

async function main() {
    const existentes = await prisma.origami.count();

    if (existentes > 0) {
        console.log("La base de datos ya contiene origamis. No se insertaron registros.");
        return;
    }

    for (const origami of origamis) {
        const { pasos, ...datos } = origami;

        await prisma.origami.create({
            data: {
                ...datos,
                pasos: {
                    create: pasos.map((paso, indice) => ({
                        numero: indice + 1,
                        titulo: paso[0],
                        descripcion: paso[1]
                    }))
                }
            }
        });
    }

    console.log(`${origamis.length} origamis insertados correctamente.`);
}

main()
    .catch((error) => {
        console.error("Error al insertar los origamis:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
