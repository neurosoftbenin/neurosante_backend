const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  signup,
  login,
  getProfile,
  updateProfile,
  deleteProfile,
  forgotPassword,
  resetPasswordHandler
} = require("../controllers/patientController");
const validate = require("../middleware/validate");
const { 
  signupSchema,
  loginSchema,
  updateSchema
} = require("../validators/patientValidator");
const { loginLimiter, signupLimiter } = require("../middleware/rateLimiter");
router.post("/signup", signupLimiter, validate(signupSchema), signup);
router.post("/login", loginLimiter, validate(loginSchema), login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPasswordHandler);
router.get("/me", auth, getProfile);
router.put("/me", auth, validate(updateSchema), updateProfile);
router.delete("/me", auth, deleteProfile);

module.exports = router;
