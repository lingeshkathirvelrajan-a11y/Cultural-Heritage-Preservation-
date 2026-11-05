const Heritage = require('../models/Heritage');
const Notification = require('../models/Notification');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const APIFeatures = require('../utils/apiFeatures');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinaryUpload');

// @desc    Get all heritage sites
// @route   GET /api/heritage
// @access  Public
exports.getHeritages = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Heritage.find({ approvalStatus: 'approved' })
      .populate('author', 'name avatar')
      .populate('category', 'name slug color'),
    req.query
  )
    .search(['name', 'location.state', 'location.district', 'description'])
    .filter()
    .sort()
    .paginate();

  const heritages = await features.query;
  const total = await Heritage.countDocuments({ approvalStatus: 'approved' });

  res.status(200).json({
    success: true,
    count: heritages.length,
    total,
    page: features.page,
    pages: Math.ceil(total / features.limit),
    data: heritages,
  });
});

// @desc    Get single heritage
// @route   GET /api/heritage/:id
// @access  Public
exports.getHeritage = asyncHandler(async (req, res, next) => {
  const heritage = await Heritage.findById(req.params.id)
    .populate('author', 'name avatar bio')
    .populate('category', 'name slug color icon')
    .populate('approvedBy', 'name');

  if (!heritage) {
    return next(new ErrorResponse(`Heritage not found with id ${req.params.id}`, 404));
  }

  // Increment views
  heritage.views += 1;
  await heritage.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: heritage });
});

// @desc    Create heritage
// @route   POST /api/heritage
// @access  Private (Researcher, Admin)
exports.createHeritage = asyncHandler(async (req, res, next) => {
  req.body.author = req.user.id;

  // Auto-approve for admin
  if (req.user.role === 'admin') {
    req.body.approvalStatus = 'approved';
    req.body.approvedBy = req.user.id;
    req.body.approvedAt = Date.now();
  }

  // Handle image uploads
  if (req.files && req.files.length > 0) {
    const imageUploads = await Promise.all(
      req.files.map((file) =>
        uploadToCloudinary(file.buffer, 'cultural-heritage/heritage')
      )
    );
    req.body.images = imageUploads.map((img) => ({
      public_id: img.public_id,
      url: img.secure_url,
    }));
  }

  const heritage = await Heritage.create(req.body);

  // Notify admins about new submission
  if (req.user.role !== 'admin') {
    const admins = await User.find({ role: 'admin' });
    await Promise.all(
      admins.map((admin) =>
        Notification.create({
          recipient: admin._id,
          sender: req.user._id,
          type: 'new_heritage',
          title: 'New Heritage Submission',
          message: `${req.user.name} submitted "${heritage.name}" for approval.`,
          link: `/admin/heritage/${heritage._id}`,
          relatedDoc: { docId: heritage._id, docModel: 'Heritage' },
        })
      )
    );
  }

  res.status(201).json({ success: true, data: heritage });
});

// @desc    Update heritage
// @route   PUT /api/heritage/:id
// @access  Private
exports.updateHeritage = asyncHandler(async (req, res, next) => {
  let heritage = await Heritage.findById(req.params.id);

  if (!heritage) {
    return next(new ErrorResponse(`Heritage not found with id ${req.params.id}`, 404));
  }

  // Check ownership or admin
  if (heritage.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to update this heritage', 403));
  }

  // If researcher updates, reset to pending
  if (req.user.role === 'researcher') {
    req.body.approvalStatus = 'pending';
  }

  heritage = await Heritage.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, data: heritage });
});

// @desc    Delete heritage
// @route   DELETE /api/heritage/:id
// @access  Private
exports.deleteHeritage = asyncHandler(async (req, res, next) => {
  const heritage = await Heritage.findById(req.params.id);

  if (!heritage) {
    return next(new ErrorResponse(`Heritage not found with id ${req.params.id}`, 404));
  }

  if (heritage.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to delete this heritage', 403));
  }

  // Delete images from cloudinary
  if (heritage.images && heritage.images.length > 0) {
    await Promise.all(
      heritage.images.map((img) => img.public_id && deleteFromCloudinary(img.public_id))
    );
  }

  await heritage.deleteOne();

  res.status(200).json({ success: true, message: 'Heritage deleted successfully' });
});

// @desc    Approve/Reject heritage (Admin)
// @route   PUT /api/heritage/:id/approve
// @access  Private/Admin
exports.approveHeritage = asyncHandler(async (req, res, next) => {
  const { status, reason } = req.body;

  const heritage = await Heritage.findById(req.params.id).populate('author', 'name email');

  if (!heritage) {
    return next(new ErrorResponse(`Heritage not found`, 404));
  }

  heritage.approvalStatus = status;
  heritage.approvedBy = req.user.id;
  heritage.approvedAt = Date.now();
  if (status === 'rejected') heritage.rejectionReason = reason;

  await heritage.save();

  // Notify author
  await Notification.create({
    recipient: heritage.author._id,
    sender: req.user._id,
    type: status === 'approved' ? 'submission_approved' : 'submission_rejected',
    title: status === 'approved' ? 'Heritage Approved!' : 'Heritage Submission Rejected',
    message:
      status === 'approved'
        ? `Your heritage "${heritage.name}" has been approved and is now live!`
        : `Your heritage "${heritage.name}" was rejected. Reason: ${reason || 'No reason provided'}`,
    link: `/heritage/${heritage._id}`,
    relatedDoc: { docId: heritage._id, docModel: 'Heritage' },
  });

  res.status(200).json({ success: true, data: heritage });
});

// @desc    Toggle bookmark
// @route   PUT /api/heritage/:id/bookmark
// @access  Private
exports.toggleBookmark = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);
  const heritageId = req.params.id;

  const isBookmarked = user.bookmarks.includes(heritageId);

  if (isBookmarked) {
    user.bookmarks = user.bookmarks.filter((id) => id.toString() !== heritageId);
  } else {
    user.bookmarks.push(heritageId);
  }

  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    bookmarked: !isBookmarked,
    message: isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks',
  });
});

// @desc    Toggle like
// @route   PUT /api/heritage/:id/like
// @access  Private
exports.toggleLike = asyncHandler(async (req, res, next) => {
  const heritage = await Heritage.findById(req.params.id);

  if (!heritage) {
    return next(new ErrorResponse('Heritage not found', 404));
  }

  const isLiked = heritage.likes.includes(req.user.id);

  if (isLiked) {
    heritage.likes = heritage.likes.filter((id) => id.toString() !== req.user.id);
  } else {
    heritage.likes.push(req.user.id);
  }

  await heritage.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    liked: !isLiked,
    likeCount: heritage.likes.length,
  });
});

// @desc    Get featured heritage
// @route   GET /api/heritage/featured
// @access  Public
exports.getFeaturedHeritages = asyncHandler(async (req, res, next) => {
  const heritages = await Heritage.find({ approvalStatus: 'approved', isFeatured: true })
    .populate('author', 'name avatar')
    .populate('category', 'name slug color')
    .limit(6)
    .sort('-createdAt');

  res.status(200).json({ success: true, count: heritages.length, data: heritages });
});

// @desc    Get user's own heritage submissions
// @route   GET /api/heritage/my-submissions
// @access  Private
exports.getMySubmissions = asyncHandler(async (req, res, next) => {
  const heritages = await Heritage.find({ author: req.user.id })
    .populate('category', 'name')
    .sort('-createdAt');

  res.status(200).json({ success: true, count: heritages.length, data: heritages });
});

// @desc    Get all heritage for admin (including pending)
// @route   GET /api/heritage/admin/all
// @access  Private/Admin
exports.getAdminHeritages = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Heritage.find().populate('author', 'name email').populate('category', 'name'),
    req.query
  )
    .filter()
    .sort()
    .paginate();

  const heritages = await features.query;
  const total = await Heritage.countDocuments();

  res.status(200).json({
    success: true,
    count: heritages.length,
    total,
    page: features.page,
    pages: Math.ceil(total / features.limit),
    data: heritages,
  });
});
