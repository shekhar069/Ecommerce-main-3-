const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const favoritesPath = path.join(__dirname, '../data/favorites.json');

// Get favorites
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile(favoritesPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Error reading favorites' });
  }
});

// Add to favorites
router.post('/:id', async (req, res) => {
  try {
    const data = await fs.readFile(favoritesPath, 'utf8');
    const favorites = JSON.parse(data);
    const productId = parseInt(req.params.id);
    
    if (!favorites.includes(productId)) {
      favorites.push(productId);
      await fs.writeFile(favoritesPath, JSON.stringify(favorites, null, 2));
    }
    
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ error: 'Error adding to favorites' });
  }
});

// Remove from favorites
router.delete('/:id', async (req, res) => {
  try {
    const data = await fs.readFile(favoritesPath, 'utf8');
    let favorites = JSON.parse(data);
    favorites = favorites.filter(id => id !== parseInt(req.params.id));
    
    await fs.writeFile(favoritesPath, JSON.stringify(favorites, null, 2));
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ error: 'Error removing from favorites' });
  }
});

module.exports = router;