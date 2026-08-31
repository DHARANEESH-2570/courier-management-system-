/**
 * api-gateway/index.js
 * Lightweight gateway + proxy examples (stub)
 */
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Proxy example - forward to booking-service (stub)
app.post('/api/bookings', async (req, res) => {
  try {
    const resp = await axios.post(process.env.BOOKING_SERVICE_URL || 'http://booking-service:4000/bookings', req.body);
    res.status(resp.status).json(resp.data);
  } catch (err) {
    res.status(500).json({ error: 'booking proxy failed', details: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`API Gateway listening on ${PORT}`));
