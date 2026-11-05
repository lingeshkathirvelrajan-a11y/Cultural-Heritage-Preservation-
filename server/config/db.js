const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const seedDemoData = require('../utils/seedDemoData');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    await seedDemoData();
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection Error: ${error.message}`);

    if (process.env.NODE_ENV === 'production') {
      console.error('❌ Production environment requires a working MongoDB connection.');
      process.exit(1);
    }

    console.log('📦 Falling back to in-memory MongoDB for local development...');
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    const conn = await mongoose.connect(uri);
    console.log(`✅ In-memory MongoDB Connected: ${conn.connection.host}`);
    await seedDemoData();
  }
};

module.exports = connectDB;
