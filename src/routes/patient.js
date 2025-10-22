const express = require("express");
const {body, param} = require("express-validator");
const router = express.Router();
const patientCOntroller = require("../controllers/patient_controller");

router.post("/signup", [
    body("nom").notEmpty(),
    body("prenom").notEmpty(),
    body("email").isEmail(),
    body("mot_de_passe").isLength({ min: 6}),
    body("telephone").notEmpty().isMobilePhone(),
    body("age").isInt({ min: 1, max: 120})
], patientCOntroller.signup);

module.exports = router; 