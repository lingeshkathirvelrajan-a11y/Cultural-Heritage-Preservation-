const Heritage = require('../models/Heritage');
const Museum = require('../models/Museum');
const Festival = require('../models/Festival');
const User = require('../models/User');
const Archive = require('../models/Archive');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get platform statistics
exports.getStats = asyncHandler(async (req, res, next) => {
  const [
    totalHeritage,
    approvedHeritage,
    pendingHeritage,
    totalMuseums,
    totalFestivals,
    totalUsers,
    totalArchives,
  ] = await Promise.all([
    Heritage.countDocuments(),
    Heritage.countDocuments({ approvalStatus: 'approved' }),
    Heritage.countDocuments({ approvalStatus: 'pending' }),
    Museum.countDocuments({ approvalStatus: 'approved' }),
    Festival.countDocuments({ approvalStatus: 'approved' }),
    User.countDocuments(),
    Archive.countDocuments({ approvalStatus: 'approved' }),
  ]);

  const unescoCount = await Heritage.countDocuments({ unescoStatus: true, approvalStatus: 'approved' });

  res.status(200).json({
    success: true,
    data: {
      totalHeritage,
      approvedHeritage,
      pendingHeritage,
      totalMuseums,
      totalFestivals,
      totalUsers,
      totalArchives,
      unescoCount,
    },
  });
});

// @desc    Get dashboard analytics for admin
exports.getDashboardAnalytics = asyncHandler(async (req, res, next) => {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  // Monthly heritage submissions
  const heritageGrowth = await Heritage.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  // Monthly user registrations
  const userGrowth = await User.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  // Approval status breakdown
  const approvalStats = await Heritage.aggregate([
    { $group: { _id: '$approvalStatus', count: { $sum: 1 } } },
  ]);

  // Role distribution
  const roleStats = await User.aggregate([
    { $group: { _id: '$role', count: { $sum: 1 } } },
  ]);

  // Top heritage by views
  const topHeritage = await Heritage.find({ approvalStatus: 'approved' })
    .sort('-views')
    .limit(5)
    .select('name views likes images');

  // Recent submissions
  const recentSubmissions = await Heritage.find({ approvalStatus: 'pending' })
    .populate('author', 'name avatar')
    .sort('-createdAt')
    .limit(5);

  res.status(200).json({
    success: true,
    data: {
      heritageGrowth,
      userGrowth,
      approvalStats,
      roleStats,
      topHeritage,
      recentSubmissions,
    },
  });
});

// @desc    Get researcher analytics
exports.getResearcherAnalytics = asyncHandler(async (req, res, next) => {
  const userId = req.user.id;

  const myHeritage = await Heritage.countDocuments({ author: userId });
  const approvedCount = await Heritage.countDocuments({ author: userId, approvalStatus: 'approved' });
  const pendingCount = await Heritage.countDocuments({ author: userId, approvalStatus: 'pending' });
  const rejectedCount = await Heritage.countDocuments({ author: userId, approvalStatus: 'rejected' });

  const topHeritage = await Heritage.find({ author: userId, approvalStatus: 'approved' })
    .sort('-views')
    .limit(5)
    .select('name views likes images');

  const monthlyUploads = await Heritage.aggregate([
    { $match: { author: require('mongoose').Types.ObjectId.createFromHexString(userId) } },
    {
      $group: {
        _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  res.status(200).json({
    success: true,
    data: { myHeritage, approvedCount, pendingCount, rejectedCount, topHeritage, monthlyUploads },
  });
});

// @desc    AI Ready placeholder endpoints
exports.aiImageRecognition = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: 'AI Image Recognition - Coming Soon',
    placeholder: true,
    features: ['Heritage site identification', 'Architecture classification', 'Period estimation'],
  });
});

exports.aiChatbot = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: 'AI Heritage Chatbot - Coming Soon',
    placeholder: true,
  });
});

exports.aiTranslation = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: 'Auto Translation - Coming Soon',
    placeholder: true,
    supportedLanguages: ['Hindi', 'Tamil', 'Telugu', 'Bengali', 'Kannada', 'Malayalam'],
  });
});

exports.heritageRecommendation = asyncHandler(async (req, res, next) => {
  // Basic recommendation based on category/location (placeholder for AI)
  const heritage = await Heritage.find({ approvalStatus: 'approved' })
    .sort('-views -averageRating')
    .limit(6)
    .populate('category', 'name');

  res.status(200).json({
    success: true,
    message: 'Basic recommendations (AI-powered recommendations coming soon)',
    data: heritage,
  });
});
