const Joi = require("joi");

const createAppointmentSchema = Joi.object({
  cliniqueId: Joi.number().integer().required(),
  specialiteId: Joi.number().integer().required(),
  date: Joi.date().iso().required(),
  heureDebut: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
  heureFin: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
  motif: Joi.string().min(3).required()
});


module.exports = { createAppointmentSchema };
