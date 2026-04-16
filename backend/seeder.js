const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI);

const products = [
  {
    name: 'Aether Pods Max',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'Immersive sound with high-fidelity audio and active noise cancellation. Designed for ultimate comfort and premium aesthetics.',
    category: 'Electronics',
    price: 549,
    countInStock: 10,
    rating: 4.8,
    numReviews: 124,
  },
  {
    name: 'Zenith Chrono Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    description: 'A masterpiece of Swiss engineering. Minimalist design with a focus on durability and elegance for the modern professional.',
    category: 'Accessories',
    price: 299,
    countInStock: 7,
    rating: 4.9,
    numReviews: 89,
  },
  {
    name: 'Lumina Desk Lamp',
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&q=80',
    description: 'Smart ambient lighting that adjusts to your mood. Featuring a sleek glass base and touch-sensitive controls.',
    category: 'Home Decor',
    price: 189,
    countInStock: 15,
    rating: 4.7,
    numReviews: 56,
  },
  {
    name: 'Nova Pro Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
    description: 'Capture the world in stunning detail. Professional-grade sensor in a compact, futuristic body.',
    category: 'Electronics',
    price: 1299,
    countInStock: 5,
    rating: 5.0,
    numReviews: 210,
  },
  {
    name: 'Onyx Backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    description: 'The ultimate commuter bag. Water-resistant, ergonomic design with hidden tech compartments.',
    category: 'Lifestyle',
    price: 149,
    countInStock: 20,
    rating: 4.6,
    numReviews: 45,
  },
  {
    name: 'Prime Coffee Press',
    image: 'https://images.unsplash.com/photo-1544350223-95114dbda370?w=800&q=80',
    description: 'Brew the perfect cup every time. High-grade stainless steel with a matte black finish.',
    category: 'Kitchen',
    price: 79,
    countInStock: 30,
    rating: 4.5,
    numReviews: 32,
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
