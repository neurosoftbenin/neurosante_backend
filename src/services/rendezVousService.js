const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { notifyAppointmentConfirmation, notifyAppointmentStatusChange } = require("../utils/notify");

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
  const duplicate = await prisma.rendezVous.findFirst({
    where: {
      patientId,
      cliniqueId,
      specialiteId,
      date: new Date(date),
      heureDebut,
      heureFin
    }
  });

  if (duplicate) {
    throw new Error("Ce rendez-vous a déjà été pris");
  }
  const overlapping = await prisma.rendezVous.findFirst({
    where: {
      patientId,
      date: new Date(date),
      OR: [
        {
          AND: [
            { heureDebut: { lte: heureDebut } },
            { heureFin: { gt: heureDebut } }
          ]
        },
        {
          AND: [
            { heureDebut: { lt: heureFin } },
            { heureFin: { gte: heureFin } }
          ]
        },
        {
          AND: [
            { heureDebut: { gte: heureDebut } },
            { heureFin: { lte: heureFin } }
          ]
        }
      ]
    }
  });

  if (overlapping) {
    throw new Error("Vous avez déjà un rendez-vous qui chevauche ce créneau horaire");
  }

  const appointment = await prisma.rendezVous.create({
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
      },
      patient: {
        select: {
          telephone: true
        }
      }
    }
  });

  if (appointment.patient.telephone) {
    await notifyAppointmentConfirmation(appointment.patient.telephone, {
      clinique: appointment.clinique.nom,
      specialite: appointment.specialite.nom,
      date: new Date(date).toLocaleDateString('fr-FR'),
      heureDebut
    });
  }

  return appointment;
}

async function getAppointmentsByPatient(patientId, page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  
  const [appointments, total] = await Promise.all([
    prisma.rendezVous.findMany({
      where: { patientId },
      orderBy: { date: "asc" },
      skip,
      take: limit,
      include: {
        clinique: true,
        specialite: true
      }
    }),
    prisma.rendezVous.count({ where: { patientId } })
  ]);

  return {
    data: appointments,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

async function traiterRendezVous({ rdvId, cliniqueId, status }) {
  const rdv = await prisma.rendezVous.findUnique({
    where: { id: rdvId },
    include: {
      patient: {
        select: { telephone: true }
      },
      clinique: {
        select: { nom: true }
      }
    }
  });

  if (!rdv || rdv.cliniqueId !== cliniqueId) {
    throw new Error("Rendez-vous introuvable ou non autorisé");
  }

  if (!["validé", "refusé"].includes(status)) {
    throw new Error("Statut invalide");
  }

  const updated = await prisma.rendezVous.update({
    where: { id: rdvId },
    data: { status }
  });
  if (rdv.patient.telephone) {
    await notifyAppointmentStatusChange(rdv.patient.telephone, status, {
      clinique: rdv.clinique.nom,
      date: rdv.date.toLocaleDateString('fr-FR'),
      heureDebut: rdv.heureDebut
    });
  }

  return updated;
}

async function getAppointmentsByClinique(cliniqueId, page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  
  const [appointments, total] = await Promise.all([
    prisma.rendezVous.findMany({
      where: { cliniqueId },
      orderBy: { date: "asc" },
      skip,
      take: limit,
      include: {
        patient: {
          select: { id: true, nom: true, prenom: true, telephone: true, email: true }
        },
        specialite: {
          select: { id: true, nom: true }
        }
      }
    }),
    prisma.rendezVous.count({ where: { cliniqueId } })
  ]);

  return {
    data: appointments,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

module.exports = { createAppointment, getAppointmentsByPatient, traiterRendezVous, getAppointmentsByClinique };
