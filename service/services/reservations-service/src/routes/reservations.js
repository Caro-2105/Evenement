const express = require('express');
const router = express.Router();
const pool = require('../db');

// Middleware JSON
router.use(express.json());

// Statuts possibles
const STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
};

// Créer une réservation
router.post('/', async (req, res) => {
  const { userId, eventId, places } = req.body;

  if (!userId || !eventId || !places) {
    return res.status(400).json({ error: 'userId, eventId and places are required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO reservations (user_id, event_id, places, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, eventId, places, STATUS.PENDING]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer les réservations d’un utilisateur
router.get('/user/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM reservations WHERE user_id = $1`,
      [userId]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Annuler une réservation
router.patch('/:id/cancel', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `UPDATE reservations SET status = $1 WHERE id = $2 RETURNING *`,
      [STATUS.CANCELLED, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;