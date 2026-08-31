/**
 * tracking-service/index.js
 * WebSocket service that accepts tracking events and broadcasts to connected admin clients.
 */
require('dotenv').config();
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const app = express();
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const events = []; // in-memory

app.post('/events', (req,res) => {
  const ev = {...req.body, received_at: new Date().toISOString()};
  events.push(ev);
  // broadcast minimal event
  wss.clients.forEach(c => {
    if (c.readyState === WebSocket.OPEN) c.send(JSON.stringify(ev));
  });
  res.json({status:'ok', ev});
});

app.get('/events/:bookingId', (req,res) => {
  const list = events.filter(e=>e.booking_id===req.params.bookingId);
  res.json(list);
});

wss.on('connection', ws => {
  console.log('ws connected');
  ws.send(JSON.stringify({hello: 'connected to tracking service'}));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log(`Tracking service on ${PORT}`));
