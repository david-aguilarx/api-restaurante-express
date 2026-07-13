// src/app.js
// Configuración central de Express (middlewares y rutas)

const express = require('express');
const app = express();

// Middleware para recibir JSON en el body de las peticiones
app.use(express.json());

// Ruta de bienvenida / verificación rápida de que el servidor vive
app.get('/', (req, res) => {
  res.json({ message: 'API de Reservaciones - Restaurante funcionando correctamente' });
});

// Aquí iremos agregando las rutas en los siguientes módulos:
// app.use('/api/auth', require('./routes/auth.routes'));
// app.use('/api/mesas', require('./routes/mesas.routes'));
// app.use('/api/reservaciones', require('./routes/reservaciones.routes'));

module.exports = app;