/**
 * payment-service/index.js
 * Stripe example - requires STRIPE_SECRET in env.
 */
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

app.post('/create-payment-intent', async (req,res) => {
  // Demo stub - in production call stripe SDK with secret
  const {amount_cents,currency='usd'} = req.body;
  res.json({client_secret: 'pi_demo_client_secret', amount_cents, currency});
});

const PORT = process.env.PORT || 4300;
app.listen(PORT, ()=> console.log(`Payment service on ${PORT}`));
