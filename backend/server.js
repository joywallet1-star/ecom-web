const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 🚨 START OF CORS FIX: Whitelist the Frontend URL 🚨
const frontendUrl = 'https://ecom-web-2.onrender.com'; // ⬅️ THIS IS YOUR LIVE FRONTEND DOMAIN!

const corsOptions = {
    // Allows requests ONLY from your deployed frontend domain
    origin: frontendUrl, 
    // Allows cookies, authorization headers, etc.
    credentials: true, 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    optionsSuccessStatus: 204
};

// Use the configured CORS middleware
app.use(cors(corsOptions));
// 🚨 END OF CORS FIX 🚨

// Middleware for parsing JSON requests
app.use(express.json());

// Import routes (These are now correctly named and should fix the 404!)
const authRoutes = require('./routes/auth');      // Change from authRoutes
const productRoutes = require('./routes/products'); // Change from productRoutes
const orderRoutes = require('./routes/orders');    // Change from orderRoutes
const userRoutes = require('./routes/users');      // Change from userRoutes
const uploadRoutes = require('./routes/uploads');  // Change from uploadRoutes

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