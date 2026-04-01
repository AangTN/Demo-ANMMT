const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const productsFile = path.join(__dirname, 'data', 'products.json');

app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

app.get('/api/products', async (_req, res) => {
  try {
    const raw = await fs.readFile(productsFile, 'utf-8');
    const products = JSON.parse(raw);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Failed to read products data.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
