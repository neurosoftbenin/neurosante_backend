const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createAppointment({ patientId, cliniqueId, specialiteId, date, motif }) {
  return await prisma.appointment.create({
    data: {
      patientId,
      cliniqueId,
      specialiteId,
      date: new Date(date),
      motif
    },
    include: {
      clinique: true,
      specialite: true
    }
  });
}

async function getAppointmentsByPatient(patientId) {
  return await prisma.appointment.findMany({
    where: { patientId },
    orderBy: { date: "asc" },
    include: {
      clinique: true,
      specialite: true
    }
  });
}

module.exports = { createAppointment, getAppointmentsByPatient };
