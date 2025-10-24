const Joi = require("joi");

const signupSchema = Joi.object({
  email: Joi.string().email().required(),
  nom: Joi.string().min(2).max(50).required(),
  prenom: Joi.string().min(2).max(50).required(),
  mot_de_passe: Joi.string().min(6).max(100).required(),
  telephone: Joi.string().pattern(/^\d{8,15}$/).required(),
  age: Joi.number().integer().min(0).max(120).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const updateSchema = Joi.object({
  nom: Joi.string().min(2).max(50),
  prenom: Joi.string().min(2).max(50),
  telephone: Joi.string().pattern(/^\d{8,15}$/),
  age: Joi.number().integer().min(0).max(120)
});

module.exports = { signupSchema, loginSchema, updateSchema };
