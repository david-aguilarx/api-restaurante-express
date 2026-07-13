// src/routes/auth.routes.js
// Rutas de autenticación

const express = require('express');
const router = express.Router();

const { register, login, perfil } = require('../controllers/auth.controller');
const verificarToken = require('../middlewares/auth.middleware');

// Rutas públicas
router.post('/register', register);
router.post('/login', login);

// Ruta protegida (requiere token válido)
router.get('/perfil', verificarToken, perfil);

module.exports = router;