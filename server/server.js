require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { port } = require('./config');
const searchRoute = require('./routes/search');

const app = express();

// --- Middleware ---
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? 'https://your-production-domain.com'
    : 'http://localhost:3000',
}));
app.use(express.json());

// --- Routes ---
app.use('/search', searchRoute);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// --- 404 Handler ---
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// --- Global Error Handler ---
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(500).json({ error: 'Internal server error.' });
});

// --- Start ---
app.listen(port, () => {
  console.log(`✅ ScholarFetch backend running on http://localhost:${port}`);
});
