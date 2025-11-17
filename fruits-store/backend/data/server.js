const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const productsRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const ordersRoutes = require('./routes/orders');
const favoritesRoutes = require('./routes/favorites');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/products', productsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/favorites', favoritesRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Fresh Fruits Store API is running!' });
});

app.listen(PORT, () => {
  console.log(`🍓 Server is running on http://localhost:${PORT}`);
});