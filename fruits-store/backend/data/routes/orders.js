const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const ordersPath = path.join(__dirname, '../data/orders.json');
const cartPath = path.join(__dirname, '../data/cart.json');
const productsPath = path.join(__dirname, '../data/products.json');

// Get all orders
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile(ordersPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Error reading orders' });
  }
});

// Create order
router.post('/', async (req, res) => {
  try {
    // Read current data
    const ordersData = await fs.readFile(ordersPath, 'utf8');
    const cartData = await fs.readFile(cartPath, 'utf8');
    const productsData = await fs.readFile(productsPath, 'utf8');
    
    const orders = JSON.parse(ordersData);
    const cart = JSON.parse(cartData);
    const products = JSON.parse(productsData);
    
    // Create new order
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      date: new Date().toISOString(),
      status: 'completed'
    };
    
    // Update stock
    cart.forEach(cartItem => {
      const product = products.find(p => p.id === cartItem.id);
      if (product) {
        product.stock -= cartItem.quantity;
      }
    });
    
    // Save updates
    orders.push(newOrder);
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2));
    await fs.writeFile(productsPath, JSON.stringify(products, null, 2));
    await fs.writeFile(cartPath, JSON.stringify([], null, 2));
    
    res.json(newOrder);
  } catch (error) {
    res.status(500).json({ error: 'Error creating order' });
  }
});

module.exports = router;