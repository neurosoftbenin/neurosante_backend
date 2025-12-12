const express = require("express");
const router = express.Router();
const validate = require("../middleware/validate");
const { cliniqueSignupSchema } = require("../validators/cliniqueValidator");
const { signup, login } = require("../controllers/cliniqueController");
const { loginLimiter, signupLimiter } = require("../middleware/rateLimiter");

router.post("/signup", signupLimiter, validate(cliniqueSignupSchema), signup);
router.post("/login", loginLimiter, login);

module.exports = router;
