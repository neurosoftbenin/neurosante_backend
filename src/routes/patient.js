/* const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const router = express.Router();
 */
/*
** POST /signup
*/
/* router.post("/signup", async (req, res) => {
  const { email, nom, prenom, mot_de_passe, telephone, age } = req.body;

  if (!email || !nom || !prenom || !mot_de_passe || !telephone || !age) {
    return res.status(400).json({ msg: "Paramètres manquants" });
  }

  try {
    const existing = await prisma.patient.findUnique({ where: { email } });

    if (existing) {
      return res.status(400).json({ msg: "Le compte existe déjà" });
    }

    const hashpwd = await bcrypt.hash(mot_de_passe, 10);

    const patient = await prisma.patient.create({
      data: {
        email,
        nom,
        prenom,
        mot_de_passe: hashpwd,
        telephone,
        age: parseInt(age)
      }
    });

    const token = jwt.sign({ id: patient.id, email }, process.env.SECRET, {
      expiresIn: "1h"
    });

    return res.status(201).json({ token });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ msg: "Erreur serveur interne" });
  }
});
 */
/*
** POST /login
*/
/* router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: "Bad parameter" });
  }

  try {
    const patient = await prisma.patient.findUnique({ where: { email } });

    if (!patient) {
      return res.status(401).json({ msg: "Invalid Credentials" });
    }

    const is_match = await bcrypt.compare(password, patient.mot_de_passe);

    if (!is_match) {
      return res.status(401).json({ msg: "Invalid Credentials" });
    }

    const token = jwt.sign(
      { id: patient.id, email: patient.email },
      process.env.SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({ token });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ msg: "Internal server error" });
  }
});

module.exports = router;
 */

const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  signup,
  login,
  getProfile,
  updateProfile,
  deleteProfile
} = require("../controllers/patientController");

router.post("/signup", signup);
router.post("/login", login);

router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);
router.delete("/me", auth, deleteProfile);

module.exports = router;
