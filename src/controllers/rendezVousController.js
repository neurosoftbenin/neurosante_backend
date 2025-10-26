const { createAppointment, getAppointmentsByPatient } = require("../services/rendezVousService");

async function bookAppointment(req, res) {
  try {
    const { cliniqueId, specialiteId, date, motif } = req.body;
    const appointment = await createAppointment({
      patientId: req.user.id,
      cliniqueId,
      specialiteId,
      date,
      motif
    });
    return res.status(201).json({ msg: "Rendez-vous enregistré", appointment });
  } catch (err) {
    return res.status(500).json({ msg: "Erreur lors de la prise de rendez-vous" });
  }
}

async function listAppointments(req, res) {
  try {
    const appointments = await getAppointmentsByPatient(req.user.id);
    return res.status(200).json(appointments);
  } catch (err) {
    return res.status(500).json({ msg: "Erreur lors de la récupération des rendez-vous" });
  }
}

module.exports = { bookAppointment, listAppointments };
