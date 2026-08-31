/**
 * booking-service/index.js
 */
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

const bookings = [];

app.post('/bookings', (req,res) => {
  const id = `b_${Date.now()}`;
  const booking = {...req.body, id, status:'created', created_at: new Date().toISOString()};
  bookings.push(booking);
  res.status(201).json(booking);
});

app.get('/bookings/:id', (req,res) => {
  const b = bookings.find(x=>x.id===req.params.id);
  if(!b) return res.status(404).json({error:'not found'});
  res.json(b);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Booking service on ${PORT}`));
