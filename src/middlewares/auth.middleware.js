// src/middlewares/auth.middleware.js
// Middleware que verifica el token JWT en rutas protegidas

const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
  // El token viene en el header: Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'No se proporcionó token de acceso' });
  }

  // authHeader tiene el formato "Bearer eyJhbGciOi..."
  const partes = authHeader.split(' ');

  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Formato de token inválido' });
  }

  const token = partes[1];

  try {
    // Verificamos que el token sea válido y no haya expirado
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos los datos del usuario en req.usuario para usarlos en los controllers
    req.usuario = payload;

    next(); // El token es válido, continuamos con la siguiente función (el controller)

  } catch (error) {
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};

module.exports = verificarToken;