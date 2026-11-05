/**
 * Database Seeder Script
 * Run: npm run seed
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcryptjs');

dotenv.config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Heritage = require('./models/Heritage');
const Museum = require('./models/Museum');
const Festival = require('./models/Festival');
const Category = require('./models/Category');
const Notification = require('./models/Notification');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB Connected');
};

const categories = [
  { name: 'UNESCO World Heritage', type: 'heritage', color: '#F0DC82', icon: '🏛️' },
  { name: 'Mughal Architecture', type: 'heritage', color: '#e8c84a', icon: '🕌' },
  { name: 'Hindu Temples', type: 'heritage', color: '#d4a820', icon: '🛕' },
  { name: 'Buddhist Sites', type: 'heritage', color: '#b08810', icon: '☸️' },
  { name: 'Forts & Palaces', type: 'heritage', color: '#8c6c0d', icon: '🏰' },
  { name: 'Ancient Ruins', type: 'heritage', color: '#5C4033', icon: '🗿' },
  { name: 'National Festival', type: 'festival', color: '#e57e12', icon: '🎉' },
  { name: 'Regional Festival', type: 'festival', color: '#d4630a', icon: '🪔' },
  { name: 'Harvest Festival', type: 'festival', color: '#b04e08', icon: '🌾' },
  { name: 'Art Museum', type: 'museum', color: '#1a56db', icon: '🖼️' },
  { name: 'History Museum', type: 'museum', color: '#1540a8', icon: '📜' },
  { name: 'Natural History', type: 'museum', color: '#0e2d80', icon: '🦕' },
];

const users = [
  { name: 'Platform Admin', email: 'admin@heritage.in', password: 'admin123', role: 'admin' },
  { name: 'Dr. Priya Sharma', email: 'researcher@heritage.in', password: 'researcher123', role: 'researcher' },
  { name: 'Arjun Mehta', email: 'visitor@heritage.in', password: 'visitor123', role: 'visitor' },
  { name: 'Prof. Lakshmi Nair', email: 'prof.lakshmi@example.com', password: 'lakshmi123', role: 'researcher' },
  { name: 'Ravi Kumar', email: 'ravi@example.com', password: 'ravi123', role: 'visitor' },
];

const seed = async () => {
  await connectDB();

  console.log('🗑️  Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Heritage.deleteMany({}),
    Museum.deleteMany({}),
    Festival.deleteMany({}),
    Category.deleteMany({}),
    Notification.deleteMany({}),
  ]);

  console.log('🏷️  Seeding categories...');
  const createdCategories = [];
  for (const cat of categories) {
    const c = new Category(cat);
    await c.save();
    createdCategories.push(c);
  }
  const catMap = Object.fromEntries(createdCategories.map(c => [c.name, c._id]));

  console.log('👤 Seeding users...');
  const createdUsers = [];
  for (const u of users) {
    const newUser = new User(u);
    await newUser.save();
    createdUsers.push(newUser);
  }
  const adminUser = createdUsers.find(u => u.role === 'admin');
  const researcherUser = createdUsers.find(u => u.role === 'researcher');

  console.log('🏛️  Seeding heritage sites...');
  const heritageData = [
    {
      name: 'Taj Mahal',
      description: 'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.',
      history: 'Construction of the Taj Mahal began in 1631 and was completed around 1648. The principal mausoleum was completed in 1643 and the surrounding buildings and garden were finished five years later.',
      architecture: 'The Taj Mahal incorporates and expands on design traditions of Persian and earlier Mughal architecture. Specific inspiration came from successful Timurid and Mughal buildings including the Gur-e-Amir.',
      constructionYear: 1632,
      location: { address: 'Dharmapuri, Tajganj, Agra', district: 'Agra', state: 'Uttar Pradesh', country: 'India', coordinates: { latitude: 27.1751, longitude: 78.0421 } },
      category: catMap['UNESCO World Heritage'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: adminUser._id,
      approvedBy: adminUser._id,
      images: [{ url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', caption: 'Taj Mahal at sunrise' }],
      tags: ['UNESCO', 'Mughal', 'Marble', 'Mausoleum'],
      openingHours: '30 minutes before sunrise to 30 minutes after sunset (Closed on Fridays)',
      entryFee: '₹250 (Indian Citizens), ₹1100 (Foreign Nationals)',
    },
    {
      name: 'Hampi Ruins',
      description: 'Hampi was the capital of the Vijayanagara Empire in the 14th–16th centuries. It is now a UNESCO World Heritage Site listed as the "Group of Monuments at Hampi".',
      constructionYear: 1336,
      location: { district: 'Vijayanagara', state: 'Karnataka', country: 'India', coordinates: { latitude: 15.3350, longitude: 76.4600 } },
      category: catMap['Ancient Ruins'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: researcherUser._id,
      approvedBy: adminUser._id,
      images: [{ url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', caption: 'Hampi Ruins' }],
      tags: ['UNESCO', 'Vijayanagara', 'Karnataka', 'Ruins'],
    },
    {
      name: 'Ajanta Caves',
      description: '29 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE. The caves include paintings and rock-cut sculptures described as among the finest surviving examples of ancient Indian art.',
      constructionYear: -200,
      location: { district: 'Aurangabad', state: 'Maharashtra', country: 'India', coordinates: { latitude: 20.5519, longitude: 75.7033 } },
      category: catMap['Buddhist Sites'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: researcherUser._id,
      approvedBy: adminUser._id,
      images: [{ url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800' }],
      tags: ['UNESCO', 'Buddhist', 'Cave', 'Paintings'],
    },
    {
      name: 'Red Fort',
      description: 'A historic fort in the city of Delhi that served as the main residence of the Mughal Emperors for nearly 200 years. Built in 1639 by the fifth Mughal Emperor Shah Jahan.',
      constructionYear: 1639,
      location: { district: 'Delhi', state: 'Delhi', country: 'India', coordinates: { latitude: 28.6562, longitude: 77.2410 } },
      category: catMap['Mughal Architecture'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: adminUser._id,
      approvedBy: adminUser._id,
      images: [{ url: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?w=800' }],
      tags: ['UNESCO', 'Mughal', 'Delhi', 'Fort'],
    },
    {
      name: 'Brihadeeswarar Temple',
      description: 'A Hindu temple dedicated to Shiva, located in Thanjavur, Tamil Nadu. Built by Raja Raja Chola I between 1003 and 1010 CE. It is part of the UNESCO World Heritage Site "Great Living Chola Temples".',
      constructionYear: 1010,
      location: { district: 'Thanjavur', state: 'Tamil Nadu', country: 'India', coordinates: { latitude: 10.7827, longitude: 79.1318 } },
      category: catMap['Hindu Temples'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: researcherUser._id,
      approvedBy: adminUser._id,
      images: [{ url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800' }],
      tags: ['UNESCO', 'Chola', 'Tamil Nadu', 'Temple'],
    },
  ];

  const createdHeritage = await Heritage.insertMany(heritageData);

  console.log('🏛  Seeding museums...');
  await Museum.insertMany([
    {
      name: 'National Museum Delhi',
      description: 'India\'s premier museum, housing a vast collection of archaeological and historical artifacts spanning 5,000 years of Indian culture.',
      location: { address: 'Janpath, New Delhi', district: 'New Delhi', state: 'Delhi', country: 'India', coordinates: { latitude: 28.6129, longitude: 77.2295 } },
      ticketPrice: { adult: 20, child: 5, foreign: 650 },
      openingHours: { monday: 'Closed', tuesday: '10:00 AM - 6:00 PM', wednesday: '10:00 AM - 6:00 PM', thursday: '10:00 AM - 6:00 PM', friday: '10:00 AM - 6:00 PM', saturday: '10:00 AM - 8:00 PM', sunday: '10:00 AM - 6:00 PM' },
      gallery: [{ url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' }],
      approvalStatus: 'approved',
      isFeatured: true,
      author: adminUser._id,
    },
    {
      name: 'Indian Museum Kolkata',
      description: 'One of the oldest and largest museums in India, established in 1814. Houses remarkable collections of natural history, Indian art, and culture.',
      location: { district: 'Kolkata', state: 'West Bengal', country: 'India', coordinates: { latitude: 22.5583, longitude: 88.3513 } },
      ticketPrice: { adult: 30, child: 5, foreign: 500 },
      gallery: [{ url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600' }],
      approvalStatus: 'approved',
      isFeatured: true,
      author: adminUser._id,
    },
  ]);

  console.log('🎉 Seeding festivals...');
  await Festival.insertMany([
    {
      name: 'Diwali',
      description: 'The festival of lights, Diwali is one of India\'s most celebrated festivals symbolizing the victory of light over darkness and knowledge over ignorance.',
      origin: 'Ancient India - has roots in Hinduism, Jainism, Sikhism, and some Buddhist traditions.',
      location: { city: 'Pan India', state: 'Pan India', country: 'India' },
      culturalPractices: {
        dance: ['Garba', 'Bharatanatyam'],
        music: ['Carnatic', 'Hindustani'],
        cuisine: ['Kheer', 'Ladoo', 'Gulab Jamun'],
        traditions: ['Lighting Diyas', 'Rangoli', 'Fireworks'],
      },
      approvalStatus: 'approved',
      isFeatured: true,
      author: adminUser._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=600' }],
    },
    {
      name: 'Holi',
      description: 'The festival of colors, celebrating the arrival of spring, end of winter, and the blossoming of love.',
      location: { city: 'Pan India', state: 'Pan India', country: 'India' },
      approvalStatus: 'approved',
      isFeatured: true,
      author: adminUser._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=600' }],
    },
  ]);

  // Welcome notifications
  for (const user of createdUsers) {
    await Notification.create({
      recipient: user._id,
      type: 'system',
      title: 'Welcome to Cultural Heritage Platform!',
      message: `Hello ${user.name}! Welcome to the Cultural Heritage Preservation Platform. Start exploring India's rich heritage!`,
    });
  }

  console.log('');
  console.log('✅ Database seeded successfully!');
  console.log('');
  console.log('📧 Demo Credentials:');
  console.log('   Admin:      admin@heritage.in       / admin123');
  console.log('   Researcher: researcher@heritage.in  / researcher123');
  console.log('   Visitor:    visitor@heritage.in     / visitor123');
  console.log('');

  process.exit(0);
};

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
