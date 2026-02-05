const express = require('express');
const router = express.Router();
const pool = require('../db');

// Middleware CORS + JSON
router.use(express.json());

// Liste tous les événements
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Créer un événement simple
router.post('/', async (req, res) => {
  const { title, artist, description, date, price, places } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO events (title, artist, description, date, price, places) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, artist, description, date, price, places]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;