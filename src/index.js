require("dotenv").config();
const express = require("express");
const { env } = require("./config/env.js");
const app = express();
const patientRoutes = require("./routes/patient");
const errorHandler = require("./middleware/globalErrors");
const appointmentRoutes = require("./routes/rendez_vous");
const cliniqueRoutes = require("./routes/clinique");
const { swaggerSpec, swaggerUi, swaggerUiOptions } = require("./config/swagger");
const { morgan }= require("morgan");
const logger = require("./config/logger.js");

app.use(express.json());

app.use("/api/appointments", appointmentRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/cliniques", cliniqueRoutes);
app.use(errorHandler);
app.use(morgan("dev"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
console.log("📘 Swagger disponible : http://localhost:3000/api-docs");
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
