const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createPatient({ email, nom, prenom, mot_de_passe, telephone, age }) {
  const existing = await prisma.patient.findUnique({ where: { email } });
  if (existing) throw new Error("Le compte existe déjà");

  const hashpwd = await bcrypt.hash(mot_de_passe, 10);
  const patient = await prisma.patient.create({
    data: { email, nom, prenom, mot_de_passe: hashpwd, telephone, age: parseInt(age) }
  });

  const token = jwt.sign({ id: patient.id, email }, process.env.SECRET, { expiresIn: "1h" });
  return token;
}

async function loginPatient({ email, password }) {
  const patient = await prisma.patient.findUnique({ where: { email } });
  if (!patient) throw new Error("Identifiants invalides");

  const isMatch = await bcrypt.compare(password, patient.mot_de_passe);
  if (!isMatch) throw new Error("Identifiants invalides");

  const token = jwt.sign({ id: patient.id, email: patient.email }, process.env.SECRET, { expiresIn: "1h" });
  return token;
}

async function getPatient(id) {
  const patient = await prisma.patient.findUnique({ where: { id } });
  if (!patient) throw new Error("Patient introuvable");
  return patient;
}

async function updatePatient(id, data) {
  const updated = await prisma.patient.update({
    where: { id },
    data
  });
  return updated;
}

async function deletePatient(id) {
  await prisma.patient.delete({ where: { id } });
  return { msg: "Compte supprimé avec succès" };
}

module.exports = {
  createPatient,
  loginPatient,
  getPatient,
  updatePatient,
  deletePatient
};
