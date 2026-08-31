/**
 * notification-service/index.js
 * Twilio / Firebase notification stubs
 */
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

app.post('/notify', (req,res) => {
  const {to, message, channel='sms'} = req.body;
  // stub: log and return success
  console.log(`Notify ${to} via ${channel}: ${message}`);
  res.json({ok:true});
});

const PORT = process.env.PORT || 4400;
app.listen(PORT, ()=> console.log(`Notification service on ${PORT}`));
