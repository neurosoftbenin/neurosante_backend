require("dotenv").config();
const express = require("express");
const app = express();
const patientRoutes = require("./routes/patient");
const errorHandler = require("./middleware/globalErrors");
const appointmentRoutes = require("./routes/rendez_vous");
const cliniqueRoutes = require("./routes/clinique");
const { specs, swaggerUi } = require("./config/swagger");

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
app.use("/api/appointments", appointmentRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/cliniques", cliniqueRoutes);
app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
