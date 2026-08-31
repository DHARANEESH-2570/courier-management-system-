/**
 * reporting-service/index.js
 * Simple analytics endpoints (demo)
 */
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req,res) => res.json({ok:true}));
app.get('/reports/summary', (req,res) => {
  res.json({bookings_today: 12, active_couriers: 5});
});

const PORT = process.env.PORT || 4500;
app.listen(PORT, ()=> console.log(`Reporting service on ${PORT}`));
