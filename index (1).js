/**
 * auth-service/index.js
 * Simple auth service (demo). Use a real DB and secure password hashing in production.
 */
require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const users = []; // in-memory demo

app.post('/register', (req, res) => {
  const {name,email,password,role} = req.body;
  const id = `u_${Date.now()}`;
  users.push({id,name,email,password,role});
  res.json({id,name,email,role});
});

app.post('/login', (req, res) => {
  const {email,password} = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if(!user) return res.status(401).json({error:'invalid'});
  const token = jwt.sign({sub:user.id,role:user.role}, process.env.JWT_SECRET || 'change-me', {expiresIn:'8h'});
  res.json({token});
});

app.get('/me', (req,res) => {
  const auth = req.headers.authorization?.split(' ')[1];
  if(!auth) return res.status(401).send('unauth');
  try {
    const payload = jwt.verify(auth, process.env.JWT_SECRET || 'change-me');
    res.json({user: payload});
  } catch(e) { res.status(401).json({error:'invalid token'}) }
});

const PORT = process.env.PORT || 3500;
app.listen(PORT, ()=> console.log(`Auth service on ${PORT}`));
