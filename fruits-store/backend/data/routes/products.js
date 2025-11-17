const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const productsPath = path.join(__dirname, '../data/products.json');

// Get all products
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile(productsPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Error reading products' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const data = await fs.readFile(productsPath, 'utf8');
    const products = JSON.parse(data);
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error reading product' });
  }
});

// Update product stock
router.patch('/:id/stock', async (req, res) => {
  try {
    const data = await fs.readFile(productsPath, 'utf8');
    const products = JSON.parse(data);
    const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
    
    
    if (productIndex !== -1) {
      products[productIndex].stock = req.body.stock;
      await fs.writeFile(productsPath, JSON.stringify(products, null, 2));
      res.json(products[productIndex]);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error updating stock' });
  }
});

module.exports = router;