const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = new PrismaClient();

async function registerClinique(data) {
  const { nom, email, localisation, password, specialites, disponibilites } = data;

  const existing = await prisma.clinique.findUnique({ where: { email } });
  if (existing) throw new Error("Cette clinique est déjà inscrite");

  const hashedPassword = await bcrypt.hash(password, 10);

  const clinique = await prisma.clinique.create({
    data: {
      nom,
      email,
      localisation,
      password: hashedPassword,
      specialites: {
        create: specialites.map((s) => ({ nom: s }))
      },
      disponibilites: {
        create: disponibilites.map((d) => ({
          jour: d.jour,
          heureDebut: d.heureDebut,
          heureFin: d.heureFin
        }))
      }
    },
    include: {
      specialites: true,
      disponibilites: true
    }
  });

  const token = jwt.sign({ id: clinique.id, email: clinique.email }, process.env.SECRET, {
    expiresIn: "7d"
  });

  return {
    token,
    clinique: {
      id: clinique.id,
      nom: clinique.nom,
      email: clinique.email,
      localisation: clinique.localisation,
      specialites: clinique.specialites,
      disponibilites: clinique.disponibilites
    }
  };
}

async function loginClinique(email, password) {
  const clinique = await prisma.clinique.findUnique({ where: { email } });
  if (!clinique) throw new Error("Email incorrect");

  const valid = await bcrypt.compare(password, clinique.password);
  if (!valid) throw new Error("Mot de passe incorrect");

  const token = jwt.sign({ id: clinique.id, email: clinique.email }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

  return {
    token,
    clinique: {
      id: clinique.id,
      nom: clinique.nom,
      email: clinique.email,
      localisation: clinique.localisation
    }
  };
}

module.exports = { registerClinique, loginClinique };
