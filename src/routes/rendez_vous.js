const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createAppointmentSchema } = require("../validators/rendezVousValidator");
const { bookAppointment, listAppointments } = require("../controllers/rendezVousController");

router.post("patient/take", auth, validate(createAppointmentSchema), bookAppointment);
router.get("patient/list", auth, listAppointments);

module.exports = router;
