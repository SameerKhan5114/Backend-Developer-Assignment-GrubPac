const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('principal', 'teacher').required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const uploadSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500).optional(),
  subject: Joi.string().required(),
  start_time: Joi.date().iso().required(),
  end_time: Joi.date().iso().greater(Joi.ref('start_time')).required(),
  duration: Joi.number().integer().positive().required(),
});

const rejectSchema = Joi.object({
  reason: Joi.string().min(5).max(200).required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  uploadSchema,
  rejectSchema,
};
