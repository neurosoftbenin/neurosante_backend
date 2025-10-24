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
const validate = require("../middleware/validate");
const { 
  signupSchema,
  loginSchema,
  updateSchema
} = require("../validators/patientValidator");

router.post("/signup",validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.get("/me", auth, getProfile);
router.put("/me", auth, validate(updateSchema), updateProfile);
router.delete("/me", auth, deleteProfile);

module.exports = router;
