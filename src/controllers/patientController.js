const {
  createPatient,
  loginPatient,
  getPatient,
  updatePatient,
  deletePatient,
  requestPasswordReset,
  resetPassword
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
    const token = await loginPatient({ email, telephone, password });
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
    // Only allow specific fields to be updated
    const allowedFields = ['nom', 'prenom', 'telephone', 'age', 'email'];
    const filteredData = {};
    
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        filteredData[field] = req.body[field];
      }
    }
    
    const updated = await updatePatient(req.user.id, filteredData);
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

async function forgotPassword(req, res) {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ msg: "L'email est requis" });
  }
  
  try {
    const result = await requestPasswordReset(email);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(404).json({ msg: err.message });
  }
}

async function resetPasswordHandler(req, res) {
  const { token, newPassword } = req.body;
  
  if (!token || !newPassword) {
    return res.status(400).json({ msg: "Token et nouveau mot de passe requis" });
  }
  
  if (newPassword.length < 6) {
    return res.status(400).json({ msg: "Le mot de passe doit contenir au moins 6 caractères" });
  }
  
  try {
    const result = await resetPassword(token, newPassword);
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
  deleteProfile,
  forgotPassword,
  resetPasswordHandler
};

