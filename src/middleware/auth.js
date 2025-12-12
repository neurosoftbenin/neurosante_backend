const jwt = require("jsonwebtoken");
require('dotenv').config();

module.exports = function authClinique(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Token manquant ou invalide" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.SECRET);
    req.clinique = { id: decoded.id };
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token invalide" });
  }
}
