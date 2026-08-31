/**
 * routing-service/index.js
 * Uses Mapbox directions (placeholder). Replace with real Mapbox calls and API key.
 */
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.post('/route', async (req,res) => {
  const {from, to} = req.body;
  // placeholder response structure similar to Mapbox Directions
  res.json({distance_meters:1200, duration_seconds:600, geometry: {type:'LineString', coordinates: [[from.lon,from.lat],[to.lon,to.lat]]}});
});

const PORT = process.env.PORT || 4200;
app.listen(PORT, ()=> console.log(`Routing service on ${PORT}`));
