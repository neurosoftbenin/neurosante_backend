-- CreateTable
CREATE TABLE "Patient" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "email" TEXT,
    "password" TEXT NOT NULL,
    "telephone" TEXT,
    "age" INTEGER,
    "resetPasswordToken" TEXT,
    "resetPasswordExpires" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Clinique" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "email" TEXT,
    "localisation" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "telephone" TEXT
);

-- CreateTable
CREATE TABLE "Specialite" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "cliniqueId" INTEGER NOT NULL,
    CONSTRAINT "Specialite_cliniqueId_fkey" FOREIGN KEY ("cliniqueId") REFERENCES "Clinique" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Disponibilite" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jour" TEXT NOT NULL,
    "heureDebut" TEXT NOT NULL,
    "heureFin" TEXT NOT NULL,
    "cliniqueId" INTEGER NOT NULL,
    "specialiteId" INTEGER NOT NULL,
    CONSTRAINT "Disponibilite_cliniqueId_fkey" FOREIGN KEY ("cliniqueId") REFERENCES "Clinique" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Disponibilite_specialiteId_fkey" FOREIGN KEY ("specialiteId") REFERENCES "Specialite" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RendezVous" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "patientId" INTEGER NOT NULL,
    "cliniqueId" INTEGER NOT NULL,
    "specialiteId" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "motif" TEXT NOT NULL,
    "jour" TEXT NOT NULL,
    "heureDebut" TEXT NOT NULL,
    "heureFin" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'en_attente',
    CONSTRAINT "RendezVous_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RendezVous_cliniqueId_fkey" FOREIGN KEY ("cliniqueId") REFERENCES "Clinique" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RendezVous_specialiteId_fkey" FOREIGN KEY ("specialiteId") REFERENCES "Specialite" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Patient_email_key" ON "Patient"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_telephone_key" ON "Patient"("telephone");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_resetPasswordToken_key" ON "Patient"("resetPasswordToken");

-- CreateIndex
CREATE UNIQUE INDEX "Clinique_email_key" ON "Clinique"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Clinique_telephone_key" ON "Clinique"("telephone");
