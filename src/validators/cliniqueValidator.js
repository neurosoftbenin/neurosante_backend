const Joi = require("joi");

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
  email: Joi.string().email().required(),
  localisation: Joi.string().min(2).max(100).required(),
  password: Joi.string().min(6).max(100).required(),
  specialites: Joi.array().items(specialiteSchema).min(1).required()
});

module.exports = { cliniqueSignupSchema };
