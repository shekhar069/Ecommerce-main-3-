const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const cartPath = path.join(__dirname, '../data/cart.json');

// Get cart
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile(cartPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Error reading cart' });
  }
});

// Add to cart
router.post('/', async (req, res) => {
  try {
    const data = await fs.readFile(cartPath, 'utf8');
    const cart = JSON.parse(data);
    const { product, quantity } = req.body;
    
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    
    await fs.writeFile(cartPath, JSON.stringify(cart, null, 2));
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Error adding to cart' });
  }
});

// Update cart item
router.put('/:id', async (req, res) => {
  try {
    const data = await fs.readFile(cartPath, 'utf8');
    const cart = JSON.parse(data);
    const itemIndex = cart.findIndex(item => item.id === parseInt(req.params.id));
    
    if (itemIndex !== -1) {
      cart[itemIndex].quantity = req.body.quantity;
      await fs.writeFile(cartPath, JSON.stringify(cart, null, 2));
      res.json(cart);
    } else {
      res.status(404).json({ error: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error updating cart' });
  }
});

// Remove from cart
router.delete('/:id', async (req, res) => {
  try {
    const data = await fs.readFile(cartPath, 'utf8');
    let cart = JSON.parse(data);
    cart = cart.filter(item => item.id !== parseInt(req.params.id));
    
    await fs.writeFile(cartPath, JSON.stringify(cart, null, 2));
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Error removing from cart' });
  }
});

// Clear cart
router.delete('/', async (req, res) => {
  try {
    await fs.writeFile(cartPath, JSON.stringify([], null, 2));
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: 'Error clearing cart' });
  }
});

module.exports = router;