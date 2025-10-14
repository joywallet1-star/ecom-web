const mongoose = require('mongoose');
const Product = require('./models/product');
require('dotenv').config();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 79.99,
    category: "Electronics",
    brand: "Sony",
    countInStock: 15,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"],
    rating: 4.5,
    numReviews: 10,
  },
  {
    name: "Smartphone X Pro",
    description: "Latest smartphone with advanced camera and processor",
    price: 899.99,
    category: "Electronics",
    brand: "Apple",
    countInStock: 8,
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300"],
    rating: 4.8,
    numReviews: 25,
  },
  {
    name: "Running Shoes",
    description: "Comfortable running shoes for all terrains",
    price: 59.99,
    category: "Sports",
    brand: "Nike",
    countInStock: 20,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"],
    rating: 4.3,
    numReviews: 15,
  },
  {
    name: "Laptop Pro",
    description: "High-performance laptop for work and gaming",
    price: 1299.99,
    category: "Electronics",
    brand: "Dell",
    countInStock: 5,
    images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300"],
    rating: 4.6,
    numReviews: 30,
  },
  {
    name: "Smart Watch",
    description: "Feature-rich smartwatch with health monitoring",
    price: 199.99,
    category: "Electronics",
    brand: "Samsung",
    countInStock: 12,
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"],
    rating: 4.4,
    numReviews: 18,
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB Atlas');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Add sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products added successfully');

    console.log('🎉 Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();