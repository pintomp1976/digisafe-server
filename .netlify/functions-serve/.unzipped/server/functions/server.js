const serverless = require('serverless-http');
const express = require('express');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');

const app = express();

app.use(express.json());
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://sandbox.payfast.co.za", "https://www.payfast.co.za"],
    },
  },
}));

// Enforce HTTPS
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https' && process.env.NODE_ENV === 'production') {
    res.redirect(`https://${req.header('host')}${req.url}`);
  } else {
    next();
  }
});

app.post('/api/subscribe', [
  body('email').isEmail().normalizeEmail(),
  body('name').trim().escape()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  res.json({ success: true });
});

app.get('/api/config', (req, res) => {
  res.json({
    payfast_url: process.env.PAYFAST_URL || 'https://www.payfast.co.za/eng/process',
    merchant_id: process.env.PAYFAST_MERCHANT_ID || '10000100',
    merchant_key: process.env.PAYFAST_MERCHANT_KEY || '46f0cd694581a'
  });
});

module.exports.handler = serverless(app);
