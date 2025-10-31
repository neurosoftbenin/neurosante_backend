const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createPatient({ email, nom, prenom, password, telephone, age }) {
  if (email) {
    const existing = await prisma.patient.findUnique({ where: { email } });
    if (existing) throw new Error("Un compte avec cet email existe déjà");
  } else {
    const existing = await prisma.patient.findUnique({ where: { telephone } });
    if (existing) throw new Error("Un compte avec ce numéro existe déjà");
  }
  const hashpwd = await bcrypt.hash(password, 10);
  const patient = await prisma.patient.create({
    data: {
      nom,
      prenom,
      password: hashpwd,
      age: parseInt(age),
      ...(email ? { email } : { telephone })
    }
  });
  const token = jwt.sign({ id: patient.id }, process.env.SECRET, { expiresIn: "1h" });
  return token;
}

async function loginPatient({ email, telephone, password }) {
  const patient = await prisma.patient.findFirst({
    where: email ? { email } : { telephone }
  });
  if (!patient) throw new Error("Identifiants invalides");
  const isMatch = await bcrypt.compare(password, patient.password);
  if (!isMatch) throw new Error("Identifiants invalides");
  const token = jwt.sign({ id: patient.id }, process.env.SECRET, { expiresIn: "1h" });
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
