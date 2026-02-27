const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/dishes', require('./routes/dishes'));
app.use('/api/reservations', require('./routes/reservations'));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connecté');
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Serveur lancé sur le port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.error('❌ Erreur MongoDB :', err));