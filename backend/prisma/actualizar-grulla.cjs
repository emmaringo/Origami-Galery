
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const pasos = [
    {
        numero: 1,
        titulo: "Preparar el papel",
        descripcion: "Coloca una hoja cuadrada sobre una superficie plana, con la cara de color hacia abajo y una esquina apuntando hacia ti."
    },
    {
        numero: 2,
        titulo: "Formar el primer triángulo",
        descripcion: "Lleva la esquina superior hasta la esquina inferior, doblando el papel por la diagonal. Marca bien el pliegue."
    },
    {
        numero: 3,
        titulo: "Completar el triángulo",
        descripcion: "Dobla la esquina izquierda sobre la derecha para obtener un triángulo más pequeño."
    },
    {
        numero: 4,
        titulo: "Formar el primer cuadrado",
        descripcion: "Levanta la solapa superior, abre el bolsillo y aplana el papel siguiendo los pliegues existentes hasta formar un cuadrado."
    },
    {
        numero: 5,
        titulo: "Voltear el papel",
        descripcion: "Gira completamente la figura para trabajar con la otra cara."
    },
    {
        numero: 6,
        titulo: "Formar el segundo cuadrado",
        descripcion: "Levanta la solapa de este lado, abre el bolsillo y aplánalo siguiendo los pliegues existentes."
    },
    {
        numero: 7,
        titulo: "Marcar el primer pliegue lateral",
        descripcion: "Dobla el borde inferior izquierdo de la capa superior hacia la línea central. Marca el pliegue y vuelve a desplegarlo."
    },
    {
        numero: 8,
        titulo: "Marcar el segundo pliegue lateral",
        descripcion: "Dobla el borde inferior derecho hacia la línea central. Marca el pliegue y vuelve a desplegarlo."
    },
    {
        numero: 9,
        titulo: "Marcar el pliegue superior",
        descripcion: "Dobla la punta superior hacia abajo para crear una línea horizontal de referencia. Después vuelve a desplegarla."
    },
    {
        numero: 10,
        titulo: "Realizar el primer pliegue de pétalo",
        descripcion: "Levanta la punta inferior de la capa superior y abre el papel. Lleva los bordes laterales hacia el centro siguiendo las marcas anteriores. Aplana la figura para formar un rombo alargado."
    },
    {
        numero: 11,
        titulo: "Voltear la figura",
        descripcion: "Gira el modelo para trabajar sobre la cara posterior."
    },
    {
        numero: 12,
        titulo: "Marcar el pliegue lateral posterior",
        descripcion: "Dobla el borde inferior izquierdo de la capa superior hacia la línea central. Marca el pliegue y vuelve a desplegarlo."
    },
    {
        numero: 13,
        titulo: "Marcar el segundo pliegue posterior",
        descripcion: "Dobla el borde inferior derecho hacia la línea central. Marca el pliegue y vuelve a desplegarlo."
    },
    {
        numero: 14,
        titulo: "Marcar la parte superior posterior",
        descripcion: "Dobla la punta superior hacia abajo, marca el pliegue y vuelve a desplegarla."
    },
    {
        numero: 15,
        titulo: "Completar la base pájaro",
        descripcion: "Levanta la punta inferior de la capa superior y realiza el pliegue de pétalo siguiendo las marcas. Aplana el papel. Ahora tienes la base pájaro."
    },
    {
        numero: 16,
        titulo: "Estrechar el primer lado",
        descripcion: "En la base pájaro, dobla el borde inferior izquierdo de la capa superior hacia la línea central."
    },
    {
        numero: 17,
        titulo: "Estrechar el segundo lado",
        descripcion: "Dobla el borde inferior derecho de la capa superior hacia la línea central."
    },
    {
        numero: 18,
        titulo: "Voltear la base pájaro",
        descripcion: "Gira completamente el modelo para trabajar sobre la cara posterior."
    },
    {
        numero: 19,
        titulo: "Estrechar el tercer lado",
        descripcion: "Dobla el borde inferior izquierdo de la capa superior hacia la línea central."
    },
    {
        numero: 20,
        titulo: "Estrechar el cuarto lado",
        descripcion: "Dobla el borde inferior derecho de la capa superior hacia la línea central. La figura tendrá cuatro puntas estrechas."
    },
    {
        numero: 21,
        titulo: "Formar el cuello",
        descripcion: "Realiza un pliegue invertido hacia el interior con una de las puntas inferiores. Ábrela ligeramente, invierte el pliegue y vuelve a cerrarla para levantarla."
    },
    {
        numero: 22,
        titulo: "Formar la cola",
        descripcion: "Repite el pliegue invertido hacia el interior con la otra punta inferior, levantándola en dirección opuesta al cuello."
    },
    {
        numero: 23,
        titulo: "Formar la cabeza",
        descripcion: "En la punta del cuello, realiza un pequeño pliegue invertido hacia el interior para crear la cabeza y el pico."
    },
    {
        numero: 24,
        titulo: "Doblar las alas",
        descripcion: "Dobla un ala hacia abajo por un lado y después dobla la otra hacia abajo por el lado contrario."
    },
    {
        numero: 25,
        titulo: "Dar forma a la grulla",
        descripcion: "Sujeta suavemente el cuerpo y separa las alas para dar volumen. Ajusta con cuidado el cuello, la cola y las alas."
    }
];

async function actualizarGrulla() {
    const grulla = await prisma.origami.findFirst({
        where: { nombre: "Grulla japonesa" }
    });

    if (!grulla) {
        throw new Error("No se encontró la grulla japonesa.");
    }

    await prisma.paso.deleteMany({
        where: { origamiId: grulla.id }
    });

    await prisma.paso.createMany({
        data: pasos.map((paso) => ({
            ...paso,
            origamiId: grulla.id
        }))
    });

    console.log("Tutorial de la grulla actualizado.");
    console.log("Total de pasos:", pasos.length);
}

actualizarGrulla()
    .catch((error) => {
        console.error("Error al actualizar:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
