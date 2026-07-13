// src/routes/mesas.routes.js

const express = require('express');
const router = express.Router();

const {
  obtenerMesas,
  obtenerMesaPorId,
  crearMesa,
  actualizarMesa,
  desactivarMesa,
} = require('../controllers/mesas.controller');

const verificarToken = require('../middlewares/auth.middleware');
const verificarRol = require('../middlewares/roles.middleware');

// Rutas públicas
router.get('/', obtenerMesas);
router.get('/:id', obtenerMesaPorId);

// Rutas solo para admin (primero verifica token, luego verifica rol)
router.post('/', verificarToken, verificarRol('admin'), crearMesa);
router.put('/:id', verificarToken, verificarRol('admin'), actualizarMesa);
router.delete('/:id', verificarToken, verificarRol('admin'), desactivarMesa);

module.exports = router;