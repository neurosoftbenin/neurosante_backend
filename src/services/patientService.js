const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { sendPasswordResetEmail } = require("../utils/send_code");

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

async function requestPasswordReset(email) {
  const patient = await prisma.patient.findUnique({ where: { email } });
  if (!patient) {
    throw new Error("Aucun compte avec cet email n'existe");
  }
  const resetToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  const resetExpires = new Date(Date.now() + 3600000); // 1 hour
  await prisma.patient.update({
    where: { email },
    data: {
      resetPasswordToken: hashedToken,
      resetPasswordExpires: resetExpires
    }
  });
  await sendPasswordResetEmail(email, resetToken);
  return { msg: "Email de réinitialisation envoyé" };
}

async function resetPassword(token, newPassword) {
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
  const patient = await prisma.patient.findFirst({
    where: {
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { gt: new Date() }
    }
  });
  if (!patient) {
    throw new Error("Token invalide ou expiré");
  }
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await prisma.patient.update({
    where: { id: patient.id },
    data: {
      password: hashedPassword,
      resetPasswordToken: null,
      resetPasswordExpires: null
    }
  });

  return { msg: "Mot de passe réinitialisé avec succès" };
}

module.exports = {
  createPatient,
  loginPatient,
  getPatient,
  updatePatient,
  deletePatient,
  requestPasswordReset,
  resetPassword
};
