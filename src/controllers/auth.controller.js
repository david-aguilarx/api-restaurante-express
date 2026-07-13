// src/controllers/auth.controller.js
// Lógica de negocio para registro, login y perfil de usuario

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// ============================
// POST /api/auth/register
// ============================
const register = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;

    // Validación básica de campos requeridos
    if (!nombre || !correo || !password) {
      return res.status(400).json({ message: 'Nombre, correo y password son obligatorios' });
    }

    // Verificamos que el correo no esté ya registrado
    const existeUsuario = await pool.query(
      'SELECT id FROM usuarios WHERE correo = $1',
      [correo]
    );

    if (existeUsuario.rows.length > 0) {
      return res.status(409).json({ message: 'Ese correo ya está registrado' });
    }

    // Encriptamos la contraseña antes de guardarla (nunca en texto plano)
    const saltRounds = 10;
    const passwordEncriptada = await bcrypt.hash(password, saltRounds);

    // Insertamos el nuevo usuario (rol "cliente" por defecto, definido en la tabla)
    const nuevoUsuario = await pool.query(
      `INSERT INTO usuarios (nombre, correo, password)
       VALUES ($1, $2, $3)
       RETURNING id, nombre, correo, rol, created_at`,
      [nombre, correo, passwordEncriptada]
    );

    res.status(201).json({
      message: 'Usuario registrado correctamente',
      usuario: nuevoUsuario.rows[0],
    });

  } catch (error) {
    console.error('Error en register:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// ============================
// POST /api/auth/login
// ============================
const login = async (req, res) => {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({ message: 'Correo y password son obligatorios' });
    }

    // Buscamos al usuario por correo
    const resultado = await pool.query(
      'SELECT * FROM usuarios WHERE correo = $1',
      [correo]
    );

    const usuario = resultado.rows[0];

    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    // Comparamos la contraseña enviada con la encriptada en la base de datos
    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    // Generamos el JWT con la info esencial del usuario (nunca metas la password aquí)
    const token = jwt.sign(
      { id: usuario.id, correo: usuario.correo, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({
      message: 'Login exitoso',
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    });

  } catch (error) {
    console.error('Error en login:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// ============================
// GET /api/auth/perfil
// ============================
const perfil = async (req, res) => {
  try {
    // req.usuario viene del middleware de autenticación (auth.middleware.js)
    const resultado = await pool.query(
      'SELECT id, nombre, correo, rol, created_at FROM usuarios WHERE id = $1',
      [req.usuario.id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.status(200).json(resultado.rows[0]);

  } catch (error) {
    console.error('Error en perfil:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

module.exports = { register, login, perfil };