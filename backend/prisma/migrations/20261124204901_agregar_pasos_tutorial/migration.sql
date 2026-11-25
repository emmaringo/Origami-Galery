-- CreateTable
CREATE TABLE "Paso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "origamiId" INTEGER NOT NULL,
    "numero" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "imagenUrl" TEXT,
    CONSTRAINT "Paso_origamiId_fkey" FOREIGN KEY ("origamiId") REFERENCES "Origami" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Origami" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "dificultad" TEXT NOT NULL,
    "material" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "imagenUrl" TEXT,
    "tiempoMinutos" INTEGER NOT NULL DEFAULT 10,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Origami" ("categoria", "createdAt", "descripcion", "dificultad", "id", "imagenUrl", "material", "nombre", "updatedAt") SELECT "categoria", "createdAt", "descripcion", "dificultad", "id", "imagenUrl", "material", "nombre", "updatedAt" FROM "Origami";
DROP TABLE "Origami";
ALTER TABLE "new_Origami" RENAME TO "Origami";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Paso_origamiId_numero_key" ON "Paso"("origamiId", "numero");
