require('dotenv').config();
const express = require('express');
const cors = require('cors');

let analyzeRoutes, searchRoutes;
try {
  analyzeRoutes = require('./routes/analyze');
  searchRoutes = require('./routes/search');
} catch (err) {
  console.error('Failed to load routes:', err.message);
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(express.json());

app.use('/api/analyze', analyzeRoutes);
app.use('/api/search', searchRoutes);

app.get('/', (req, res) => {
  res.send('SoundDNA Backend is running');
});

const server = app.listen(PORT, () => {
  console.log(`🚀 SoundDNA server running on port ${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err.message);
  process.exit(1);
});
