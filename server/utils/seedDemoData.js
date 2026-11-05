const User = require('../models/User');
const Heritage = require('../models/Heritage');
const Museum = require('../models/Museum');
const Festival = require('../models/Festival');
const Category = require('../models/Category');
const Notification = require('../models/Notification');

// ─── demo users ────────────────────────────────────────────────────────────────
const demoUsers = [
  { name: 'Platform Admin',   email: 'admin@heritage.in',      password: 'admin123',      role: 'admin' },
  { name: 'Dr. Priya Sharma', email: 'researcher@heritage.in', password: 'researcher123', role: 'researcher' },
  { name: 'Arjun Mehta',      email: 'visitor@heritage.in',    password: 'visitor123',    role: 'visitor' },
];

// ─── categories ────────────────────────────────────────────────────────────────
const categoryData = [
  { name: 'UNESCO World Heritage', type: 'heritage', color: '#F0DC82', icon: '🏛️' },
  { name: 'Mughal Architecture',   type: 'heritage', color: '#e8c84a', icon: '🕌' },
  { name: 'Hindu Temples',         type: 'heritage', color: '#d4a820', icon: '🛕' },
  { name: 'Buddhist Sites',        type: 'heritage', color: '#b08810', icon: '☸️' },
  { name: 'Forts & Palaces',       type: 'heritage', color: '#8c6c0d', icon: '🏰' },
  { name: 'Ancient Ruins',         type: 'heritage', color: '#5C4033', icon: '🗿' },
  { name: 'National Festival',     type: 'festival', color: '#e57e12', icon: '🎉' },
  { name: 'Regional Festival',     type: 'festival', color: '#d4630a', icon: '🪔' },
  { name: 'Art Museum',            type: 'museum',   color: '#1a56db', icon: '🖼️' },
  { name: 'History Museum',        type: 'museum',   color: '#1540a8', icon: '📜' },
];

// ─── main entry point ──────────────────────────────────────────────────────────
const seedDemoData = async () => {
  const userCount = await User.countDocuments();
  if (userCount > 0) {
    // Already seeded — skip silently
    return;
  }

  // ── users ──────────────────────────────────────────────────────────────────
  const createdUsers = [];
  for (const payload of demoUsers) {
    const user = await User.create(payload);
    createdUsers.push(user);
  }
  const admin      = createdUsers.find(u => u.role === 'admin');
  const researcher = createdUsers.find(u => u.role === 'researcher');

  // ── categories ──────────────────────────────────────────────────────────────
  const createdCats = await Category.insertMany(categoryData);
  const catMap = Object.fromEntries(createdCats.map(c => [c.name, c._id]));

  // ── heritage sites ──────────────────────────────────────────────────────────
  await Heritage.insertMany([
    {
      name: 'Taj Mahal',
      description:
        'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the Yamuna in Agra, built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal.',
      history:
        'Construction began in 1631 and was completed around 1648. The principal mausoleum was finished in 1643.',
      architecture:
        'The Taj Mahal incorporates Persian and earlier Mughal architectural traditions. Its distinctive onion dome is flanked by four minarets.',
      constructionYear: 1632,
      location: {
        address: 'Dharmapuri, Tajganj, Agra',
        district: 'Agra',
        state: 'Uttar Pradesh',
        country: 'India',
        coordinates: { latitude: 27.1751, longitude: 78.0421 },
      },
      category: catMap['UNESCO World Heritage'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: admin._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', caption: 'Taj Mahal at sunrise' }],
      tags: ['UNESCO', 'Mughal', 'Marble', 'Mausoleum', 'Agra'],
      openingHours: '30 min before sunrise to 30 min after sunset (closed Fridays)',
      entryFee: '₹250 (Indian Citizens), ₹1100 (Foreign Nationals)',
    },
    {
      name: 'Hampi Ruins',
      description:
        'Hampi was the capital of the Vijayanagara Empire in the 14th–16th centuries. It is a UNESCO World Heritage Site known as the "Group of Monuments at Hampi".',
      constructionYear: 1336,
      location: {
        district: 'Vijayanagara',
        state: 'Karnataka',
        country: 'India',
        coordinates: { latitude: 15.3350, longitude: 76.4600 },
      },
      category: catMap['Ancient Ruins'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', caption: 'Hampi Ruins' }],
      tags: ['UNESCO', 'Vijayanagara', 'Karnataka', 'Ruins'],
    },
    {
      name: 'Ajanta Caves',
      description:
        '29 rock-cut Buddhist cave monuments from the 2nd century BCE to ~480 CE, containing some of the finest surviving examples of ancient Indian art.',
      constructionYear: -200,
      location: {
        district: 'Aurangabad',
        state: 'Maharashtra',
        country: 'India',
        coordinates: { latitude: 20.5519, longitude: 75.7033 },
      },
      category: catMap['Buddhist Sites'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800', caption: 'Ajanta rock-cut caves' }],
      tags: ['UNESCO', 'Buddhist', 'Cave', 'Paintings', 'Maharashtra'],
    },
    {
      name: 'Red Fort',
      description:
        'A historic fort in Delhi that served as the main residence of the Mughal Emperors for nearly 200 years. Built in 1639 by Emperor Shah Jahan.',
      constructionYear: 1639,
      location: {
        district: 'Delhi',
        state: 'Delhi',
        country: 'India',
        coordinates: { latitude: 28.6562, longitude: 77.2410 },
      },
      category: catMap['Mughal Architecture'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: admin._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?w=800', caption: 'Red Fort Delhi' }],
      tags: ['UNESCO', 'Mughal', 'Delhi', 'Fort'],
    },
    {
      name: 'Brihadeeswarar Temple',
      description:
        'A Hindu temple dedicated to Shiva in Thanjavur, Tamil Nadu. Built by Raja Raja Chola I between 1003 and 1010 CE. Part of the UNESCO "Great Living Chola Temples".',
      constructionYear: 1010,
      location: {
        district: 'Thanjavur',
        state: 'Tamil Nadu',
        country: 'India',
        coordinates: { latitude: 10.7827, longitude: 79.1318 },
      },
      category: catMap['Hindu Temples'],
      unescoStatus: true,
      isFeatured: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800', caption: 'Brihadeeswarar Temple' }],
      tags: ['UNESCO', 'Chola', 'Tamil Nadu', 'Temple'],
    },
    {
      name: 'Khajuraho Temples',
      description:
        'A group of Hindu and Jain temples in Madhya Pradesh, famous for their Nagara-style architectural symbolism and intricate sculptures.',
      constructionYear: 950,
      location: {
        district: 'Chhatarpur',
        state: 'Madhya Pradesh',
        country: 'India',
        coordinates: { latitude: 24.8318, longitude: 79.9199 },
      },
      category: catMap['Hindu Temples'],
      unescoStatus: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', caption: 'Khajuraho temple carvings' }],
      tags: ['UNESCO', 'Temple', 'Madhya Pradesh', 'Sculptures'],
    },
    {
      name: 'Sun Temple Konark',
      description:
        'A 13th-century Hindu Sun Temple at Konark, Odisha, designed as a chariot of the sun god Surya with 24 wheels and 7 horses.',
      constructionYear: 1250,
      location: {
        district: 'Puri',
        state: 'Odisha',
        country: 'India',
        coordinates: { latitude: 19.8976, longitude: 86.0944 },
      },
      category: catMap['Hindu Temples'],
      unescoStatus: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', caption: 'Konark Sun Temple' }],
      tags: ['UNESCO', 'Odisha', 'Sun Temple', 'Chola'],
    },
    {
      name: 'Ellora Caves',
      description:
        'A UNESCO World Heritage Site representing a remarkable series of rock-cut temples and monasteries representing Buddhism, Hinduism, and Jainism.',
      constructionYear: 600,
      location: {
        district: 'Aurangabad',
        state: 'Maharashtra',
        country: 'India',
        coordinates: { latitude: 20.0258, longitude: 75.1780 },
      },
      category: catMap['Buddhist Sites'],
      unescoStatus: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', caption: 'Ellora rock-cut temples' }],
      tags: ['UNESCO', 'Cave', 'Maharashtra', 'Rock-cut'],
    },
    {
      name: 'Fatehpur Sikri',
      description:
        'A fortified ancient city near Agra built by Emperor Akbar in the 16th century. It served as the Mughal capital for 14 years before being abandoned.',
      constructionYear: 1571,
      location: {
        district: 'Agra',
        state: 'Uttar Pradesh',
        country: 'India',
        coordinates: { latitude: 27.0945, longitude: 77.6677 },
      },
      category: catMap['Mughal Architecture'],
      unescoStatus: true,
      approvalStatus: 'approved',
      author: admin._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800', caption: 'Fatehpur Sikri courtyard' }],
      tags: ['UNESCO', 'Mughal', 'Akbar', 'Agra'],
    },
    {
      name: 'Sanchi Stupa',
      description:
        'One of the oldest stone structures in India and an important Buddhist monument. Built by Emperor Ashoka in the 3rd century BCE to enshrine relics of the Buddha.',
      constructionYear: -273,
      location: {
        district: 'Raisen',
        state: 'Madhya Pradesh',
        country: 'India',
        coordinates: { latitude: 23.4793, longitude: 77.7387 },
      },
      category: catMap['Buddhist Sites'],
      unescoStatus: true,
      approvalStatus: 'approved',
      author: researcher._id,
      approvedBy: admin._id,
      approvedAt: new Date(),
      images: [{ url: 'https://images.unsplash.com/photo-1609766857566-a11d8ea4e5c9?w=800', caption: 'Sanchi Stupa gateway' }],
      tags: ['UNESCO', 'Buddhist', 'Ashoka', 'Madhya Pradesh'],
    },
  ]);

  // ── museums ─────────────────────────────────────────────────────────────────
  await Museum.insertMany([
    {
      name: 'National Museum Delhi',
      description:
        "India's premier museum, housing a vast collection of archaeological and historical artifacts spanning 5,000 years of Indian culture.",
      location: {
        address: 'Janpath, New Delhi',
        district: 'New Delhi',
        state: 'Delhi',
        country: 'India',
        coordinates: { latitude: 28.6129, longitude: 77.2295 },
      },
      ticketPrice: { adult: 20, child: 5, foreign: 650 },
      openingHours: {
        monday: 'Closed',
        tuesday: '10:00 AM - 6:00 PM',
        wednesday: '10:00 AM - 6:00 PM',
        thursday: '10:00 AM - 6:00 PM',
        friday: '10:00 AM - 6:00 PM',
        saturday: '10:00 AM - 8:00 PM',
        sunday: '10:00 AM - 6:00 PM',
      },
      gallery: [{ url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', caption: 'Museum exterior' }],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
    },
    {
      name: 'Indian Museum Kolkata',
      description:
        'One of the oldest and largest museums in India, established in 1814. Houses remarkable collections of natural history, Indian art, and culture.',
      location: {
        district: 'Kolkata',
        state: 'West Bengal',
        country: 'India',
        coordinates: { latitude: 22.5583, longitude: 88.3513 },
      },
      ticketPrice: { adult: 30, child: 5, foreign: 500 },
      gallery: [{ url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600', caption: 'Indian Museum gallery' }],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
    },
    {
      name: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya',
      description:
        'Formerly the Prince of Wales Museum, this iconic Mumbai institution houses a vast collection of Indian art, history and natural history.',
      location: {
        district: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        coordinates: { latitude: 18.9267, longitude: 72.8329 },
      },
      ticketPrice: { adult: 85, child: 20, foreign: 500 },
      gallery: [{ url: 'https://images.unsplash.com/photo-1526547541286-73a7aaa22f3b?w=600', caption: 'CSMVS exterior' }],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
    },
  ]);

  // ── festivals ────────────────────────────────────────────────────────────────
  await Festival.insertMany([
    {
      name: 'Diwali',
      description:
        'The festival of lights — one of India\'s most celebrated festivals, symbolizing the victory of light over darkness and good over evil.',
      origin: 'Ancient India — rooted in Hinduism, Jainism, Sikhism and some Buddhist traditions.',
      location: { city: 'Pan India', state: 'Pan India', country: 'India' },
      traditions: ['Lighting Diyas', 'Rangoli', 'Fireworks', 'Sweets exchange'],
      culturalPractices: {
        dance: ['Garba', 'Bharatanatyam'],
        music: ['Carnatic', 'Hindustani'],
        cuisine: ['Kheer', 'Ladoo', 'Gulab Jamun'],
      },
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=600', caption: 'Diwali lights' }],
    },
    {
      name: 'Holi',
      description:
        'The festival of colors celebrating the arrival of spring, the end of winter, and the blossoming of love.',
      location: { city: 'Pan India', state: 'Pan India', country: 'India' },
      traditions: ['Color throwing', 'Water play', 'Bonfire (Holika Dahan)', 'Gujiya sweets'],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=600', caption: 'Holi colors' }],
    },
    {
      name: 'Pongal',
      description:
        'A four-day harvest festival celebrated in Tamil Nadu expressing gratitude to the Sun God, rain, and farm animals.',
      location: { city: 'Pan India', state: 'Tamil Nadu', country: 'India' },
      traditions: ['Pongal dish preparation', 'Kolam drawing', 'Cattle worship', 'Kite flying'],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1617306758424-d52bfa6e5a05?w=600', caption: 'Pongal celebration' }],
    },
    {
      name: 'Durga Puja',
      description:
        'A major Hindu festival celebrating goddess Durga\'s victory over the demon Mahishasura. The biggest celebration is in West Bengal.',
      location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
      traditions: ['Pandal hopping', 'Dhunuchi dance', 'Sindoor Khela', 'Dhak drumming'],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1563291589-12e04a4cdc56?w=600', caption: 'Durga Puja idol' }],
    },
    {
      name: 'Navratri',
      description:
        'Nine nights of devotion to goddess Durga, celebrated most vibrantly in Gujarat with Garba and Dandiya Raas dance performances.',
      location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
      traditions: ['Garba dance', 'Dandiya Raas', 'Fasting', 'Kanya Puja'],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1602508673672-c7f4fa9f3eee?w=600', caption: 'Navratri Garba' }],
    },
    {
      name: 'Onam',
      description:
        'The state harvest festival of Kerala, marked by elaborate feasts (Sadhya), snake boat races, and floral carpet (Pookalam) arrangements.',
      location: { city: 'Thrissur', state: 'Kerala', country: 'India' },
      traditions: ['Pookalam', 'Vallamkali boat race', 'Sadhya feast', 'Pulikali tiger dance'],
      approvalStatus: 'approved',
      isFeatured: true,
      author: admin._id,
      gallery: [{ url: 'https://images.unsplash.com/photo-1624461048816-b9b96be12db7?w=600', caption: 'Onam Pookalam' }],
    },
  ]);

  // ── welcome notifications ────────────────────────────────────────────────────
  const notifications = createdUsers.map(u => ({
    recipient: u._id,
    type: 'system',
    title: 'Welcome to Cultural Heritage Platform!',
    message: `Hello ${u.name}! Welcome to the Cultural Heritage Preservation Platform. Start exploring India's rich heritage!`,
  }));
  await Notification.insertMany(notifications);

  console.log('✅ Demo data seeded: 3 users, 10 heritage sites, 3 museums, 6 festivals, 10 categories.');
};

module.exports = seedDemoData;
