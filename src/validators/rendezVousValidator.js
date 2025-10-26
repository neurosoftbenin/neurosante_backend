const Joi = require("joi");

const createAppointmentSchema = Joi.object({
  cliniqueId: Joi.number().integer().required(),
  specialiteId: Joi.number().integer().required(),
  date: Joi.date().iso().greater("now").required(),
  motif: Joi.string().min(5).max(255).required()
});

module.exports = { createAppointmentSchema };
