const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/producthub';

const products = [
  // Electronics
  {
    name: 'iPhone 15 Pro Max',
    price: 159900,
    category: 'Electronics',
    description: 'Latest Apple flagship with A17 Pro chip, titanium design, and 48MP camera system.',
    stock: 25,
    rating: 4.8,
  },
  {
    name: 'Sony WH-1000XM5',
    price: 29990,
    category: 'Electronics',
    description: 'Industry-leading noise cancellation headphones with 30-hour battery life.',
    stock: 40,
    rating: 4.7,
  },
  // Clothing
  {
    name: 'Levi\'s 501 Original Jeans',
    price: 3499,
    category: 'Clothing',
    description: 'Classic straight-fit jeans with authentic vintage wash and durable denim.',
    stock: 120,
    rating: 4.3,
  },
  {
    name: 'Nike Air Max 270',
    price: 12995,
    category: 'Clothing',
    description: 'Lifestyle sneakers featuring the tallest Air unit yet for unmatched comfort.',
    stock: 65,
    rating: 4.5,
  },
  // Food
  {
    name: 'Darjeeling First Flush Tea',
    price: 1299,
    category: 'Food',
    description: 'Premium single-estate first flush Darjeeling tea with delicate muscatel flavor.',
    stock: 200,
    rating: 4.6,
  },
  {
    name: 'Organic Kashmir Saffron',
    price: 4999,
    category: 'Food',
    description: 'Grade-1 pure Kashmiri saffron threads, hand-picked and lab-tested for purity.',
    stock: 50,
    rating: 4.9,
  },
  // Books
  {
    name: 'Atomic Habits by James Clear',
    price: 499,
    category: 'Books',
    description: 'Proven framework for building good habits and breaking bad ones.',
    stock: 300,
    rating: 4.8,
  },
  {
    name: 'The Pragmatic Programmer',
    price: 2799,
    category: 'Books',
    description: 'Timeless guide to software craftsmanship, from journeyman to master developer.',
    stock: 85,
    rating: 4.7,
  },
  // Furniture
  {
    name: 'ErgoMax Pro Office Chair',
    price: 24999,
    category: 'Furniture',
    description: 'Ergonomic mesh office chair with lumbar support, adjustable armrests, and headrest.',
    stock: 30,
    rating: 4.4,
  },
  {
    name: 'Sheesham Wood Bookshelf',
    price: 18999,
    category: 'Furniture',
    description: 'Solid sheesham wood 5-tier bookshelf with honey finish and anti-topple wall mount.',
    stock: 15,
    rating: 4.2,
  },
  // Sports
  {
    name: 'Yonex Astrox 88D Pro',
    price: 16990,
    category: 'Sports',
    description: 'Professional badminton racket with Rotational Generator System for powerful smashes.',
    stock: 20,
    rating: 4.6,
  },
  {
    name: 'Fitness Tracker Band Pro',
    price: 3499,
    category: 'Sports',
    description: 'Advanced fitness tracker with heart rate monitor, SpO2, GPS, and 14-day battery.',
    stock: 150,
    rating: 4.1,
  },
  // Beauty
  {
    name: 'Forest Essentials Night Cream',
    price: 2675,
    category: 'Beauty',
    description: 'Luxurious ayurvedic night cream with jasmine and saffron for radiant skin.',
    stock: 80,
    rating: 4.3,
  },
  {
    name: 'Biotique Bio Kelp Shampoo',
    price: 399,
    category: 'Beauty',
    description: 'Protein-rich botanical shampoo for falling hair with fresh growth nutrients.',
    stock: 250,
    rating: 3.9,
  },
  // Automotive
  {
    name: 'Bosch Car Dash Camera',
    price: 8999,
    category: 'Automotive',
    description: 'Full HD dash cam with night vision, G-sensor, and 140° wide-angle lens.',
    stock: 45,
    rating: 4.4,
  },
  {
    name: 'Michelin Pilot Sport 4',
    price: 12500,
    category: 'Automotive',
    description: 'Ultra-high performance summer tyre with Dynamic Response technology.',
    stock: 60,
    rating: 4.6,
  },
  // Toys
  {
    name: 'LEGO Technic Bugatti Chiron',
    price: 34999,
    category: 'Toys',
    description: '3,599-piece advanced building set with W16 engine, movable pistons, and rear spoiler.',
    stock: 10,
    rating: 4.9,
  },
  {
    name: 'Funskool Monopoly Classic',
    price: 899,
    category: 'Toys',
    description: 'The classic property trading board game for the whole family, Indian edition.',
    stock: 180,
    rating: 4.2,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB connected for seeding');

    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    await Product.insertMany(products);
    console.log(`🌱 Seeded ${products.length} products successfully!`);

    await mongoose.connection.close();
    console.log('👋 Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
