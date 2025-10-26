const express = require("express");
const router = express.Router();
const validate = require("../middleware/validate");
const { cliniqueSignupSchema } = require("../validators/cliniqueValidator");
const { signup, login } = require("../controllers/cliniqueController");

router.post("/signup", validate(cliniqueSignupSchema), signup);
router.post("/login", login);

module.exports = router;
