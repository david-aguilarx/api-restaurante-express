// src/middlewares/roles.middleware.js
// Middleware que verifica que el usuario autenticado tenga un rol permitido
// Debe usarse SIEMPRE después de verificarToken, porque depende de req.usuario

const verificarRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ message: 'No autenticado' });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ message: 'No tienes permisos para realizar esta acción' });
    }

    next();
  };
};

module.exports = verificarRol;