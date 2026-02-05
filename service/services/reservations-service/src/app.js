const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const reservationsRoutes = require('./routes/reservations');
app.use('/reservations', reservationsRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Reservations service running on port ${PORT}`);
});