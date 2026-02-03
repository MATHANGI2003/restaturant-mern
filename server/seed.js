const mongoose = require('mongoose');
const path = require('path');
const Table = require('./models/Table');
const User = require('./models/User');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Table.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create sample tables
    const tables = [
      { tableNumber: 1, capacity: 2, location: 'indoor', status: 'available', features: ['window'] },
      { tableNumber: 2, capacity: 4, location: 'indoor', status: 'available', features: ['corner'] },
      { tableNumber: 3, capacity: 6, location: 'indoor', status: 'available', features: ['quiet-area'] },
      { tableNumber: 4, capacity: 2, location: 'outdoor', status: 'available', features: ['near-entrance'] },
      { tableNumber: 5, capacity: 4, location: 'outdoor', status: 'available', features: [] },
      { tableNumber: 6, capacity: 8, location: 'private', status: 'available', features: ['quiet-area', 'accessible'] },
      { tableNumber: 7, capacity: 4, location: 'bar', status: 'available', features: [] },
      { tableNumber: 8, capacity: 2, location: 'indoor', status: 'available', features: ['window'] },
      { tableNumber: 9, capacity: 6, location: 'outdoor', status: 'available', features: ['corner'] },
      { tableNumber: 10, capacity: 12, location: 'private', status: 'available', features: ['quiet-area', 'accessible'] },
      { tableNumber: 11, capacity: 4, location: 'indoor', status: 'occupied', features: [] },
      { tableNumber: 12, capacity: 2, location: 'bar', status: 'reserved', features: [] },
    ];

    await Table.insertMany(tables);
    console.log('Created sample tables');

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@restaurant.com',
      password: 'admin123',
      phone: '+1-555-0100',
      role: 'admin'
    });

    await adminUser.save();
    console.log('Created admin user');

    // Create sample customer user
    const customerUser = new User({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      phone: '+1-555-0123',
      role: 'customer'
    });

    await customerUser.save();
    console.log('Created customer user');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
