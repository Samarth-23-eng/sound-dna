require('dotenv').config();
const express = require('express');
const cors = require('cors');
const analyzeRoutes = require('./routes/analyze');
const searchRoutes = require('./routes/search');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/analyze', analyzeRoutes);
app.use('/api/search', searchRoutes);

app.get('/', (req, res) => {
  res.send('SoundDNA Backend is running');
});

app.listen(PORT, () => {
  console.log(`🚀 SoundDNA server running on port ${PORT}`);
});
