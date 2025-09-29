// index.js
const express = require("express");
const app = express();
const PORT = 3000;

// Ruta de prueba 1
app.get("/", (req, res) => {
  res.send("Hola, este es el servidor Express 🚀");
});

// Ruta de prueba 2
app.get("/about", (req, res) => {
  res.send("Esta es la ruta About, funcionando correctamente ✅");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
