const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createAppointmentSchema } = require("../validators/rendezVousValidator");
const { bookAppointment, listAppointments } = require("../controllers/rendezVousController");
const { voirRendezVousClinique } = require("../controllers/rendezVousController");
const { traiterRendezVousClinique } = require("../controllers/rendezVousController");

router.get("/clinique/list", auth, voirRendezVousClinique); 
router.post("/patient/take", auth, validate(createAppointmentSchema), bookAppointment);
router.get("/patient/list", auth, listAppointments);
router.post("/clinique/treat", auth, traiterRendezVousClinique);

module.exports = router;
