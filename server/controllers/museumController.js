const Museum = require('../models/Museum');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const APIFeatures = require('../utils/apiFeatures');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinaryUpload');

exports.getMuseums = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Museum.find({ approvalStatus: 'approved' }).populate('author', 'name avatar'),
    req.query
  )
    .search(['name', 'location.state', 'location.district'])
    .filter()
    .sort()
    .paginate();

  const museums = await features.query;
  const total = await Museum.countDocuments({ approvalStatus: 'approved' });

  res.status(200).json({
    success: true,
    count: museums.length,
    total,
    page: features.page,
    pages: Math.ceil(total / features.limit),
    data: museums,
  });
});

exports.getMuseum = asyncHandler(async (req, res, next) => {
  const museum = await Museum.findById(req.params.id).populate('author', 'name avatar');

  if (!museum) return next(new ErrorResponse('Museum not found', 404));

  museum.views += 1;
  await museum.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: museum });
});

exports.createMuseum = asyncHandler(async (req, res, next) => {
  req.body.author = req.user.id;
  if (req.user.role === 'admin') req.body.approvalStatus = 'approved';

  if (req.files && req.files.length > 0) {
    const uploads = await Promise.all(
      req.files.map((f) => uploadToCloudinary(f.buffer, 'cultural-heritage/museums'))
    );
    req.body.gallery = uploads.map((u) => ({ public_id: u.public_id, url: u.secure_url }));
  }

  const museum = await Museum.create(req.body);
  res.status(201).json({ success: true, data: museum });
});

exports.updateMuseum = asyncHandler(async (req, res, next) => {
  let museum = await Museum.findById(req.params.id);
  if (!museum) return next(new ErrorResponse('Museum not found', 404));

  if (museum.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  museum = await Museum.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: museum });
});

exports.deleteMuseum = asyncHandler(async (req, res, next) => {
  const museum = await Museum.findById(req.params.id);
  if (!museum) return next(new ErrorResponse('Museum not found', 404));

  if (museum.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  await museum.deleteOne();
  res.status(200).json({ success: true, message: 'Museum deleted' });
});

exports.approveMuseum = asyncHandler(async (req, res, next) => {
  const museum = await Museum.findByIdAndUpdate(
    req.params.id,
    { approvalStatus: req.body.status },
    { new: true }
  );
  if (!museum) return next(new ErrorResponse('Museum not found', 404));
  res.status(200).json({ success: true, data: museum });
});

exports.getFeaturedMuseums = asyncHandler(async (req, res, next) => {
  const museums = await Museum.find({ approvalStatus: 'approved', isFeatured: true }).limit(6);
  res.status(200).json({ success: true, data: museums });
});

exports.getAdminMuseums = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Museum.find().populate('author', 'name email'),
    req.query
  ).filter().sort().paginate();

  const museums = await features.query;
  const total = await Museum.countDocuments();
  res.status(200).json({ success: true, count: museums.length, total, data: museums });
});
