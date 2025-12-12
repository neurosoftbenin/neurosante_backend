import dotenv from "dotenv";
dotenv.config();

const requiredEnvVars = [
  "DATABASE_URL",
  "SECRET",
  "PORT",
  "EMAIL_HOST",
  "EMAIL_PORT",
  "EMAIL_USER",
  "EMAIL_PASS",
  "EMAIL_FROM",
  "FRONTEND_URL",
  "TWILIO_ACCOUNT_SID",
  "TWILIO_AUTH_TOKEN",
  "TWILIO_PHONE_NUMBER",
];

requiredEnvVars.forEach((key) => {
  if (!process.env[key] || process.env[key].trim() === "") {
    throw new Error(`Variable d'environnement manquante : ${key}`);
  }
});

export default {
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.SECRET,
  port: process.env.PORT,
  email: {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    from: process.env.EMAIL_FROM,
  },
  frontendUrl: process.env.FRONTEND_URL,
  twilio: {
    sid: process.env.TWILIO_ACCOUNT_SID,
    token: process.env.TWILIO_AUTH_TOKEN,
    phone: process.env.TWILIO_PHONE_NUMBER,
  },
};
