const Joi = require("joi");
const { isValidPhoneNumber } = require("libphonenumber-js");

function validatePhone(value, helpers) {
  if (!isValidPhoneNumber(value)) {
    return helpers.error("any.invalid");
  }
  return value;
}

const disponibiliteSchema = Joi.object({
  jour: Joi.string().valid("Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche").required(),
  heureDebut: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
  heureFin: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required()
});

const specialiteSchema = Joi.object({
  nom: Joi.string().min(2).max(50).required(),
  disponibilites: Joi.array().items(disponibiliteSchema).min(1).required()
});

const cliniqueSignupSchema = Joi.object({
  nom: Joi.string().min(2).max(100).required(),
  email: Joi.string().email(),
  telephone: Joi.string().custom(validatePhone, "Validation de téléphone"),
  localisation: Joi.string().min(2).max(100).required(),
  password: Joi.string().min(6).pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{6,}$/).required(),
  specialites: Joi.array().items(specialiteSchema).min(1).required()
}).xor( "email", "telephone").messages({"object.missing": "Vous devrez fournir soit un email ou un numéro de telephone"});


module.exports = { cliniqueSignupSchema };
