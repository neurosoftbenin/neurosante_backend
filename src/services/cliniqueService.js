const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = new PrismaClient();

async function registerClinique(data) {
  const { nom, email, telephone, localisation, password, specialites } = data;
  if (email) {
    const existing = await prisma.clinique.findUnique({ where: { email } });
    if (existing) throw new Error("Cette clinique est déjà inscrite avec cet email");
  } else {
    const existing = await prisma.clinique.findUnique({ where: { telephone } });
    if (existing) throw new Error("Cette clinique est déjà inscrite avec ce numéro");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const clinique = await prisma.clinique.create({
    data: {
      nom,
      localisation,
      password: hashedPassword,
      ...(email ? { email } : { telephone })
    }
  });
  for (const s of specialites) {
    const specialite = await prisma.specialite.create({
      data: {
        nom: s.nom,
        cliniqueId: clinique.id
      }
    });
    if (Array.isArray(s.disponibilites)) {
      for (const d of s.disponibilites) {
        await prisma.disponibilite.create({
          data: {
            jour: d.jour,
            heureDebut: d.heureDebut,
            heureFin: d.heureFin,
            specialiteId: specialite.id,
            cliniqueId: clinique.id
          }
        });
      }
    }
  }
  const token = jwt.sign({ id: clinique.id }, process.env.SECRET, { expiresIn: "7d" });
  const cliniqueFinale = await prisma.clinique.findUnique({
    where: { id: clinique.id },
    include: {
      specialites: {
        include: {
          disponibilites: true
        }
      }
    }
  });
  const { password: _, ...cliniqueSansPassword } = cliniqueFinale;
  return {
    token,
    clinique: cliniqueSansPassword
  };
}

async function loginClinique({ email, telephone, password }) {
  const clinique = await prisma.clinique.findFirst({
    where: email ? { email } : { telephone }
  });
  if (!clinique) throw new Error("Identifiants incorrects");
  const valid = await bcrypt.compare(password, clinique.password);
  if (!valid) throw new Error("Mot de passe incorrect");
  const token = jwt.sign({ id: clinique.id }, process.env.SECRET, { expiresIn: "7d" });
  return {
    token,
    clinique: {
      id: clinique.id,
      nom: clinique.nom,
      email: clinique.email,
      telephone: clinique.telephone,
      localisation: clinique.localisation
    }
  };
}

module.exports = { registerClinique, loginClinique };
