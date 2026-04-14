const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Extract routers
<<<<<<< HEAD
const productRoutes = require('./src/routes/products');
const authRoutes = require('./src/routes/authRoutes');
const cartRoutes = require('./src/routes/cartRoutes');
const orderRoutes = require('./src/routes/orderRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
=======
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
>>>>>>> a5b88857697892f8ca75ef6596ce5ef46e426a64

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// General catch-all for missing routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Port mapping
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});