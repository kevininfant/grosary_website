require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/database');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

// Sample products data
const products = [
  {
    name: 'Fresh Strawberries',
    description: 'Sweet and juicy organic strawberries',
    price: 4.99,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400',
    calories: 32,
    stock: 50
  },
  {
    name: 'Organic Bananas',
    description: 'Fresh yellow bananas, perfect for smoothies',
    price: 2.99,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    calories: 89,
    stock: 100
  },
  {
    name: 'Green Apples',
    description: 'Crisp and tart Granny Smith apples',
    price: 3.49,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    calories: 52,
    stock: 75
  },
  {
    name: 'Fresh Broccoli',
    description: 'Organic broccoli crowns',
    price: 2.49,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
    calories: 34,
    stock: 40
  },
  {
    name: 'Cherry Tomatoes',
    description: 'Sweet cherry tomatoes on the vine',
    price: 3.99,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
    calories: 18,
    stock: 60
  },
  {
    name: 'Organic Carrots',
    description: 'Fresh crunchy carrots',
    price: 1.99,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400',
    calories: 41,
    stock: 80
  },
  {
    name: 'Whole Milk',
    description: 'Fresh whole milk, 1 gallon',
    price: 4.49,
    category: 'Dairy',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
    calories: 149,
    stock: 30
  },
  {
    name: 'Greek Yogurt',
    description: 'Creamy Greek yogurt, plain',
    price: 5.99,
    category: 'Dairy',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    calories: 100,
    stock: 45
  },
  {
    name: 'Cheddar Cheese',
    description: 'Sharp cheddar cheese block',
    price: 6.99,
    category: 'Dairy',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400',
    calories: 403,
    stock: 25
  },
  {
    name: 'Sourdough Bread',
    description: 'Artisan sourdough loaf',
    price: 5.49,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400',
    calories: 198,
    stock: 20
  },
  {
    name: 'Croissants',
    description: 'Buttery French croissants, pack of 6',
    price: 7.99,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    calories: 231,
    stock: 15
  },
  {
    name: 'Chicken Breast',
    description: 'Fresh boneless chicken breast',
    price: 8.99,
    category: 'Meat',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
    calories: 165,
    stock: 35
  },
  {
    name: 'Ground Beef',
    description: 'Lean ground beef, 1 lb',
    price: 7.49,
    category: 'Meat',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400',
    calories: 250,
    stock: 40
  },
  {
    name: 'Pasta',
    description: 'Italian spaghetti pasta',
    price: 2.99,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400',
    calories: 371,
    stock: 100
  },
  {
    name: 'Olive Oil',
    description: 'Extra virgin olive oil, 500ml',
    price: 12.99,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
    calories: 884,
    stock: 50
  }
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    console.log('👤 Creating admin user...');
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@grosary.com',
      password: 'admin123',
      role: 'admin',
      phone: '555-0100'
    });

    console.log('👤 Creating test user...');
    const testUser = await User.create({
      name: 'John Doe',
      email: 'user@grosary.com',
      password: 'user123',
      role: 'user',
      phone: '555-0101',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    });

    console.log('🛍️  Creating products...');
    const createdProducts = await Product.insertMany(
      products.map(p => ({ ...p, createdBy: adminUser._id }))
    );

    console.log('📦 Creating sample orders...');
    const sampleOrders = [
      {
        user: testUser._id,
        customerName: 'John Doe',
        email: 'user@grosary.com',
        phone: '555-0101',
        address: '123 Main St, New York, NY 10001',
        items: [
          {
            product: createdProducts[0]._id,
            name: createdProducts[0].name,
            price: createdProducts[0].price,
            quantity: 2
          },
          {
            product: createdProducts[1]._id,
            name: createdProducts[1].name,
            price: createdProducts[1].price,
            quantity: 3
          }
        ],
        total: (createdProducts[0].price * 2) + (createdProducts[1].price * 3),
        deliveryMethod: 'standard',
        status: 'Processing',
        paymentStatus: 'Paid',
        paymentMethod: 'Credit Card',
        transactionId: 'TXN' + Date.now() + 'ABC123'
      },
      {
        user: testUser._id,
        customerName: 'John Doe',
        email: 'user@grosary.com',
        phone: '555-0101',
        address: '123 Main St, New York, NY 10001',
        items: [
          {
            product: createdProducts[6]._id,
            name: createdProducts[6].name,
            price: createdProducts[6].price,
            quantity: 1
          },
          {
            product: createdProducts[7]._id,
            name: createdProducts[7].name,
            price: createdProducts[7].price,
            quantity: 2
          }
        ],
        total: createdProducts[6].price + (createdProducts[7].price * 2),
        deliveryMethod: 'express',
        status: 'Delivered',
        paymentStatus: 'Paid',
        paymentMethod: 'Credit Card',
        transactionId: 'TXN' + (Date.now() - 86400000) + 'ABC456'
      }
    ];

    await Order.insertMany(sampleOrders);

    console.log('✅ Database seeded successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Account:');
    console.log('  Email: admin@grosary.com');
    console.log('  Password: admin123');
    console.log('\nUser Account:');
    console.log('  Email: user@grosary.com');
    console.log('  Password: user123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
