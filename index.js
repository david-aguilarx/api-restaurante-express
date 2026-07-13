// index.js
// Punto de entrada: levanta el servidor y carga la conexión a la base de datos

require('dotenv').config();
const app = require('./src/app');
require('./src/config/db'); // Ejecuta la conexión a PostgreSQL al iniciar

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});