const { registerClinique, loginClinique } = require("../services/clinqueService");

async function signup(req, res) {
  try {
    const { token, clinique } = await registerClinique(req.body);
    return res.status(201).json({ msg: "Clinique enregistrée", token, clinique });
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;

  try {
    const { token, clinique } = await loginClinique(email, password);
    return res.status(200).json({ msg: "Connexion réussie", token, clinique });
  } catch (err) {
    return res.status(401).json({ msg: err.message });
  }
}

module.exports = { signup, login };
