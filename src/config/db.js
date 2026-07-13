// src/config/db.js
// Configuración de la conexión a PostgreSQL usando el paquete "pg"

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Probamos la conexión al iniciar el servidor
pool.connect()
  .then(() => console.log('✅ Conectado a PostgreSQL correctamente'))
  .catch((err) => console.error('❌ Error al conectar con PostgreSQL:', err.message));

module.exports = pool;
