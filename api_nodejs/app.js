require("dotenv").config();
const express = require("express");
const app = express();

// Importar las rutas
const userRoutes = require("./src/routes/userRoutes");
const cardRoutes = require("./src/routes/cardRoutes");
const paymentRoutes = require("./src/routes/paymentRoutes");

app.use(express.json());

app.use("/api/users", userRoutes);

app.use("/api/cards", cardRoutes);

app.use("/api/payments", paymentRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
