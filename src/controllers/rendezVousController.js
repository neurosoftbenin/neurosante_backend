const { createAppointment, getAppointmentsByPatient, getAppointmentsByClinique, traiterRendezVous } = require("../services/rendezVousService");

async function bookAppointment(req, res) {
  try {
    const { cliniqueId, specialiteId, date, motif, heureDebut, heureFin } = req.body;
    const appointment = await createAppointment({
      patientId: req.user.id,
      cliniqueId,
      specialiteId,
      date,
      motif,
      heureDebut,
      heureFin
    });
    const { password, ...cliniqueSansPassword } = appointment.clinique;
    const cleanAppointment = { ...appointment, clinique: cliniqueSansPassword };
    return res.status(201).json({ msg: "Rendez-vous enregistré", appointment: cleanAppointment });
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
}

async function listAppointments(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const result = await getAppointmentsByPatient(req.user.id, page, limit);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ msg: "Erreur lors de la récupération des rendez-vous" });
  }
}

async function voirRendezVousClinique(req, res) {
  const cliniqueId = req.clinique?.id;
  if (!cliniqueId) return res.status(401).json({ msg: "Authentification requise" });

  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const result = await getAppointmentsByClinique(cliniqueId, page, limit);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
}

async function traiterRendezVousClinique(req, res) {
  const cliniqueId = req.clinique?.id;
  const { rdvId, status } = req.body;
  if (!cliniqueId) return res.status(401).json({ msg: "Authentification requise" });
  try {
    const rdv = await traiterRendezVous({ rdvId, cliniqueId, status });
    return res.status(200).json({ msg: `Rendez-vous ${status}`, rendezVous: rdv });
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
}

module.exports = { bookAppointment, listAppointments, voirRendezVousClinique, traiterRendezVousClinique };
