const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'HomeKeep API is running' });
});

const PORT = process.env.PORT || 5000;
app.get('/db-test', async (req, res) => {
  const [rows] = await db.query('SELECT 1 + 1 AS result');
  res.json(rows[0]);
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));