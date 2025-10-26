const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createAppointmentSchema } = require("../validators/rendezVousValidator");
const { bookAppointment, listAppointments } = require("../controllers/rendezVousController");

router.post("/take", auth, validate(createAppointmentSchema), bookAppointment);
router.get("/list", auth, listAppointments);

module.exports = router;
