const Festival = require('../models/Festival');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const APIFeatures = require('../utils/apiFeatures');
const { uploadToCloudinary } = require('../utils/cloudinaryUpload');

exports.getFestivals = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Festival.find({ approvalStatus: 'approved' })
      .populate('author', 'name avatar')
      .populate('category', 'name slug'),
    req.query
  )
    .search(['name', 'location.state', 'description'])
    .filter()
    .sort()
    .paginate();

  const festivals = await features.query;
  const total = await Festival.countDocuments({ approvalStatus: 'approved' });

  res.status(200).json({
    success: true,
    count: festivals.length,
    total,
    page: features.page,
    pages: Math.ceil(total / features.limit),
    data: festivals,
  });
});

exports.getFestival = asyncHandler(async (req, res, next) => {
  const festival = await Festival.findById(req.params.id)
    .populate('author', 'name avatar')
    .populate('category', 'name');

  if (!festival) return next(new ErrorResponse('Festival not found', 404));

  festival.views += 1;
  await festival.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: festival });
});

exports.createFestival = asyncHandler(async (req, res, next) => {
  req.body.author = req.user.id;
  if (req.user.role === 'admin') req.body.approvalStatus = 'approved';

  if (req.files && req.files.length > 0) {
    const uploads = await Promise.all(
      req.files.map((f) => uploadToCloudinary(f.buffer, 'cultural-heritage/festivals'))
    );
    req.body.gallery = uploads.map((u) => ({ public_id: u.public_id, url: u.secure_url }));
  }

  const festival = await Festival.create(req.body);
  res.status(201).json({ success: true, data: festival });
});

exports.updateFestival = asyncHandler(async (req, res, next) => {
  let festival = await Festival.findById(req.params.id);
  if (!festival) return next(new ErrorResponse('Festival not found', 404));

  if (festival.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  festival = await Festival.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: festival });
});

exports.deleteFestival = asyncHandler(async (req, res, next) => {
  const festival = await Festival.findById(req.params.id);
  if (!festival) return next(new ErrorResponse('Festival not found', 404));

  if (festival.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  await festival.deleteOne();
  res.status(200).json({ success: true, message: 'Festival deleted' });
});

exports.approveFestival = asyncHandler(async (req, res, next) => {
  const festival = await Festival.findByIdAndUpdate(
    req.params.id,
    { approvalStatus: req.body.status },
    { new: true }
  );
  if (!festival) return next(new ErrorResponse('Festival not found', 404));
  res.status(200).json({ success: true, data: festival });
});

exports.getFeaturedFestivals = asyncHandler(async (req, res, next) => {
  const festivals = await Festival.find({ approvalStatus: 'approved', isFeatured: true }).limit(6);
  res.status(200).json({ success: true, data: festivals });
});

exports.getAdminFestivals = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Festival.find().populate('author', 'name email'),
    req.query
  ).filter().sort().paginate();

  const festivals = await features.query;
  const total = await Festival.countDocuments();
  res.status(200).json({ success: true, count: festivals.length, total, data: festivals });
});
