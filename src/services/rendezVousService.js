const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

function getJourFrancais(dateString) {
  const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  return jours[new Date(dateString).getDay()];
}

async function createAppointment({ patientId, cliniqueId, specialiteId, date, motif, heureDebut, heureFin }) {
  const jour = getJourFrancais(date);

  const dispo = await prisma.disponibilite.findFirst({
    where: {
      specialiteId,
      cliniqueId,
      jour,
      heureDebut: { lte: heureDebut },
      heureFin: { gte: heureFin }
    }
  });

  if (!dispo) {
    throw new Error("Ce créneau n'est pas disponible pour cette spécialité dans cette clinique");
  }

  const existing = await prisma.rendezVous.findFirst({
    where: {
      patientId,
      cliniqueId,
      specialiteId,
      date: new Date(date),
      heureDebut,
      heureFin
    }
  });

  if (existing) {
    throw new Error("Ce rendez-vous a déjà été pris");
  }

  return await prisma.rendezVous.create({
    data: {
      patientId,
      cliniqueId,
      specialiteId,
      date: new Date(date),
      jour,
      heureDebut,
      heureFin,
      motif
    },
    include: {
      clinique: {
        select: {
          id: true,
          nom: true,
          email: true,
          localisation: true
        }
      },
      specialite: {
        select: {
          id: true,
          nom: true
        }
      }
    }
  });
}

async function getAppointmentsByPatient(patientId) {
  return await prisma.rendezVous.findMany({
    where: { patientId },
    orderBy: { date: "asc" },
    include: {
      clinique: true,
      specialite: true
    }
  });
}

async function traiterRendezVous({ rdvId, cliniqueId, status }) {
  const rdv = await prisma.rendezVous.findUnique({
    where: { id: rdvId }
  });

  if (!rdv || rdv.cliniqueId !== cliniqueId) {
    throw new Error("Rendez-vous introuvable ou non autorisé");
  }

  if (!["validé", "refusé"].includes(status)) {
    throw new Error("Statut invalide");
  }

  return await prisma.rendezVous.update({
    where: { id: rdvId },
    data: { status }
  });
}

async function getAppointmentsByClinique(cliniqueId) {
  return await prisma.rendezVous.findMany({
    where: { cliniqueId },
    orderBy: { date: "asc" },
    include: {
      patient: {
        select: { id: true, nom: true, prenom: true, telephone: true, email: true }
      },
      specialite: {
        select: { id: true, nom: true }
      }
    }
  });
}

module.exports = { createAppointment, getAppointmentsByPatient, traiterRendezVous, getAppointmentsByClinique };
