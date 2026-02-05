const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

/**
 * POST /pay
 * Corps JSON : { reservationId: Number, amount: Number }
 * Réponse simulée : paiement accepté ou refusé aléatoirement
 */
app.post('/pay', (req, res) => {
  const { reservationId, amount } = req.body;

  if (!reservationId || !amount) {
    return res.status(400).json({ error: 'reservationId and amount are required' });
  }

  // Simulation paiement (50% réussite)
  const success = Math.random() < 0.5;

  if (success) {
    res.json({
      reservationId,
      status: 'PAID',
      message: 'Paiement accepté',
    });
  } else {
    res.status(402).json({
      reservationId,
      status: 'FAILED',
      message: 'Paiement refusé',
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Payments service running on port ${PORT}`);
});