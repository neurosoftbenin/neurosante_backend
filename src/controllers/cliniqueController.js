const { registerClinique, loginClinique } = require("../services/cliniqueService");

async function signup(req, res) {
  const { nom, email, telephone, localisation, password, specialites } = req.body;

  if (!nom || !localisation || !password || (!email && !telephone)) {
    return res.status(400).json({
      msg: "Paramètres manquants : nom, localisation, mot de passe, et email ou téléphone requis."
    });
  }
  try {
    const { token, clinique } = await registerClinique({
      nom,
      email,
      telephone,
      localisation,
      password,
      specialites
    });
    return res.status(201).json({ msg: "Clinique enregistrée", token, clinique });
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
}

async function login(req, res) {
  const { email, telephone, password } = req.body;
  if (!password || (!email && !telephone)) {
    return res.status(400).json({
      msg: "Paramètres manquants : mot de passe et email ou téléphone requis."
    });
  }
  try {
    const { token, clinique } = await loginClinique({ email, telephone, password });
    return res.status(200).json({ msg: "Connexion réussie", token, clinique });
  } catch (err) {
    return res.status(401).json({ msg: err.message });
  }
}

module.exports = { signup, login };
