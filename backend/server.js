const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require('./routes/authRoutes'); // 🚨 FIX: Added 'Routes'
const productRoutes = require('./routes/productRoutes'); // 🚨 FIX: Added 'Routes'
const orderRoutes = require('./routes/orderRoutes'); // 🚨 FIX: Added 'Routes'
const userRoutes = require('./routes/userRoutes'); // 🚨 FIX: Added 'Routes'
const uploadRoutes = require('./routes/uploadRoutes'); // 🚨 FIX: Added 'Routes'

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);

// Test routes
app.get('/', (req, res) => {
  res.json({ message: 'MERN E-commerce API is running!' });
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'API endpoint is working!' });
});

// MongoDB connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📍 API URL: http://localhost:${PORT}/api`);
  });
};

startServer();