const express = require("express");
const app = express();
require("dotenv").config();
const patientRoutes = require("./routes/patient");
const errorHandler = require("./middleware/globalErrors");

app.use(errorHandler);
app.use(express.json());
app.use("/api/patient", patientRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});