const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const APIFeatures = require('../utils/apiFeatures');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinaryUpload');

// @desc    Get all users (Admin)
exports.getUsers = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(User.find(), req.query).filter().sort().paginate();
  const users = await features.query;
  const total = await User.countDocuments();

  res.status(200).json({ success: true, count: users.length, total, data: users });
});

// @desc    Get single user
exports.getUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ErrorResponse('User not found', 404));
  res.status(200).json({ success: true, data: user });
});

// @desc    Update user role (Admin)
exports.updateUserRole = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { new: true, runValidators: true }
  );
  if (!user) return next(new ErrorResponse('User not found', 404));
  res.status(200).json({ success: true, data: user });
});

// @desc    Toggle user active status (Admin)
exports.toggleUserStatus = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ErrorResponse('User not found', 404));

  user.isActive = !user.isActive;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: user, message: `User ${user.isActive ? 'activated' : 'deactivated'}` });
});

// @desc    Delete user (Admin)
exports.deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ErrorResponse('User not found', 404));

  await user.deleteOne();
  res.status(200).json({ success: true, message: 'User deleted' });
});

// @desc    Upload avatar
exports.uploadAvatar = asyncHandler(async (req, res, next) => {
  if (!req.file) return next(new ErrorResponse('Please upload an image', 400));

  const user = await User.findById(req.user.id);

  // Delete old avatar from Cloudinary
  if (user.avatar && user.avatar.public_id) {
    await deleteFromCloudinary(user.avatar.public_id);
  }

  const result = await uploadToCloudinary(req.file.buffer, 'cultural-heritage/avatars', {
    width: 200,
    height: 200,
    crop: 'fill',
    gravity: 'face',
  });

  user.avatar = { public_id: result.public_id, url: result.secure_url };
  await user.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, avatar: user.avatar });
});

// @desc    Get user statistics
exports.getUserStats = asyncHandler(async (req, res, next) => {
  const total = await User.countDocuments();
  const visitors = await User.countDocuments({ role: 'visitor' });
  const researchers = await User.countDocuments({ role: 'researcher' });
  const admins = await User.countDocuments({ role: 'admin' });
  const active = await User.countDocuments({ isActive: true });

  // Monthly registrations (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyStats = await User.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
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
    data: { total, visitors, researchers, admins, active, monthlyStats },
  });
});
