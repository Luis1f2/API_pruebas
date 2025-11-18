const express = require("express");
require("dotenv").config();
const app = express();

const userRoutes = require("./routes/user.routes");

app.use(express.json());


app.use("/api", userRoutes);

app.listen(3000, () => {
    console.log("🗣️ Servidor corriendo en: http://localhost:3000");
});
