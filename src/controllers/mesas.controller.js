// src/controllers/mesas.controller.js

const pool = require('../config/db');

// ============================
// GET /api/mesas  (público, con filtro opcional ?disponible=true)
// ============================
const obtenerMesas = async (req, res) => {
  try {
    const { disponible } = req.query;

    let query = 'SELECT * FROM mesas';
    const valores = [];

    if (disponible !== undefined) {
      // Convertimos el string "true"/"false" de la URL a booleano real
      query += ' WHERE disponible = $1';
      valores.push(disponible === 'true');
    }

    query += ' ORDER BY numero ASC';

    const resultado = await pool.query(query, valores);
    res.status(200).json(resultado.rows);

  } catch (error) {
    console.error('Error en obtenerMesas:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// ============================
// GET /api/mesas/:id  (público)
// ============================
const obtenerMesaPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await pool.query('SELECT * FROM mesas WHERE id = $1', [id]);

    if (resultado.rows.length === 0) {
      return res.status(404).json({ message: 'Mesa no encontrada' });
    }

    res.status(200).json(resultado.rows[0]);

  } catch (error) {
    console.error('Error en obtenerMesaPorId:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// ============================
// POST /api/mesas  (solo admin)
// ============================
const crearMesa = async (req, res) => {
  try {
    const { numero, capacidad, disponible } = req.body;

    if (!numero || !capacidad) {
      return res.status(400).json({ message: 'numero y capacidad son obligatorios' });
    }

    // Verificamos que no exista ya una mesa con ese número (hay UNIQUE en la BD, pero validamos antes)
    const existeMesa = await pool.query('SELECT id FROM mesas WHERE numero = $1', [numero]);
    if (existeMesa.rows.length > 0) {
      return res.status(409).json({ message: 'Ya existe una mesa con ese número' });
    }

    const nuevaMesa = await pool.query(
      `INSERT INTO mesas (numero, capacidad, disponible)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [numero, capacidad, disponible !== undefined ? disponible : true]
    );

    res.status(201).json({
      message: 'Mesa creada correctamente',
      mesa: nuevaMesa.rows[0],
    });

  } catch (error) {
    console.error('Error en crearMesa:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// ============================
// PUT /api/mesas/:id  (solo admin)
// ============================
const actualizarMesa = async (req, res) => {
  try {
    const { id } = req.params;
    const { numero, capacidad, disponible } = req.body;

    const mesaExistente = await pool.query('SELECT * FROM mesas WHERE id = $1', [id]);
    if (mesaExistente.rows.length === 0) {
      return res.status(404).json({ message: 'Mesa no encontrada' });
    }

    const actual = mesaExistente.rows[0];

    const mesaActualizada = await pool.query(
      `UPDATE mesas
       SET numero = $1, capacidad = $2, disponible = $3
       WHERE id = $4
       RETURNING *`,
      [
        numero ?? actual.numero,
        capacidad ?? actual.capacidad,
        disponible ?? actual.disponible,
        id,
      ]
    );

    res.status(200).json({
      message: 'Mesa actualizada correctamente',
      mesa: mesaActualizada.rows[0],
    });

  } catch (error) {
    console.error('Error en actualizarMesa:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// ============================
// DELETE /api/mesas/:id  (solo admin) - Soft delete: solo marca disponible = false
// ============================
const desactivarMesa = async (req, res) => {
  try {
    const { id } = req.params;

    const mesaExistente = await pool.query('SELECT * FROM mesas WHERE id = $1', [id]);
    if (mesaExistente.rows.length === 0) {
      return res.status(404).json({ message: 'Mesa no encontrada' });
    }

    await pool.query('UPDATE mesas SET disponible = false WHERE id = $1', [id]);

    res.status(200).json({ message: 'Mesa desactivada correctamente' });

  } catch (error) {
    console.error('Error en desactivarMesa:', error.message);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

module.exports = {
  obtenerMesas,
  obtenerMesaPorId,
  crearMesa,
  actualizarMesa,
  desactivarMesa,
};