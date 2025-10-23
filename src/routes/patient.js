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
