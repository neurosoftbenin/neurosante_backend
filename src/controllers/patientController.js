const {
  createPatient,
  loginPatient,
  getPatient,
  updatePatient,
  deletePatient
} = require("../services/patientService");

async function signup(req, res) {
  const { email, nom, prenom, password, telephone, age } = req.body;
  if (!nom || !prenom || !password ||  (!email && !telephone) || !age) {
    return res.status(400).json({ msg: "Paramètres manquants" });
  }
  try {
    const token = await createPatient({ email, nom, prenom, password, telephone, age });
    return res.status(201).json({ token });
  } catch (err) {
    const status = err.message.includes("existe déjà") ? 400 : 500;
    return res.status(status).json({ msg: err.message });
  }
}

async function login(req, res) {
  const { email, telephone, password } = req.body;
  if ( (!email && !telephone) || !password) {
    return res.status(400).json({ msg: "Bad parameter" });
  }
  try {
    const token = await loginPatient({ email, password });
    return res.status(200).json({ token });
  } catch (err) {
    const status = err.message.includes("invalides") ? 401 : 500;
    return res.status(status).json({ msg: err.message });
  }
}

async function getProfile(req, res) {
  try {
    const patient = await getPatient(req.user.id);
    return res.status(200).json(patient);
  } catch (err) {
    return res.status(404).json({ msg: err.message });
  }
}

async function updateProfile(req, res) {
  try {
    const updated = await updatePatient(req.user.id, req.body);
    delete updated.password;
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
}

async function deleteProfile(req, res) {
  try {
    const result = await deletePatient(req.user.id);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
}

module.exports = {
  signup,
  login,
  getProfile,
  updateProfile,
  deleteProfile
};

