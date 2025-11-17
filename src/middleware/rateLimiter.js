const rateLimit = require("express-rate-limit");

// Rate limiter for login endpoints - max 5 attempts per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: { msg: "Trop de tentatives de connexion. Veuillez réessayer dans 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
  // Skip successful requests (don't count them towards limit)
  skipSuccessfulRequests: true,
});

// Rate limiter for signup endpoints - max 3 accounts per hour
const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3,
  message: { msg: "Trop de tentatives d'inscription. Veuillez réessayer plus tard." },
  standardHeaders: true,
  legacyHeaders: false,
});

// General API rate limiter - max 100 requests per 15 minutes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { msg: "Trop de requêtes. Veuillez réessayer plus tard." },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { loginLimiter, signupLimiter, apiLimiter };
