const Joi = require("joi");
const { isValidPhoneNumber } = require("libphonenumber-js");

function validatePhone(value, helpers) {
  if (!isValidPhoneNumber(value)) {
    return helpers.error("any.invalid");
  }
  return value;
}

const signupSchema = Joi.object({
  email: Joi.string().email(),
  nom: Joi.string().min(2).max(50).required(),
  prenom: Joi.string().min(2).max(50).required(),
  password: Joi.string().min(6).pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{6,}$/).required(),
  telephone: Joi.string().custom(validatePhone, "Validation téléphone"),
  age: Joi.number().integer().min(0).max(120).required()
}).xor( "email", "telephone").messages({"object.missing": "Vous devrez fournir soit un email ou un numéro de telephone"});

const loginSchema = Joi.object({
  email: Joi.string().email(),
  telephone: Joi.string().custom(validatePhone, "Validation téléphone"),
  password: Joi.string().required()
}).xor( "email", "telephone").messages({"object.missing": "Vous devrez vous connecter avec soit un email ou un numéro de telephone"});

const updateSchema = Joi.object({
  nom: Joi.string().min(2).max(50),
  prenom: Joi.string().min(2).max(50),
  telephone: Joi.string().pattern(/^\d{8,15}$/),
  age: Joi.number().integer().min(0).max(120)
});

module.exports = { signupSchema, loginSchema, updateSchema };
