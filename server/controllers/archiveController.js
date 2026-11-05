const Archive = require('../models/Archive');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const APIFeatures = require('../utils/apiFeatures');
const { uploadToCloudinary } = require('../utils/cloudinaryUpload');

exports.getArchives = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(
    Archive.find({ approvalStatus: 'approved', isPublic: true }).populate('author', 'name'),
    req.query
  )
    .search(['title', 'description', 'tags'])
    .filter()
    .sort()
    .paginate();

  const archives = await features.query;
  const total = await Archive.countDocuments({ approvalStatus: 'approved', isPublic: true });

  res.status(200).json({
    success: true,
    count: archives.length,
    total,
    page: features.page,
    pages: Math.ceil(total / features.limit) || 1,
    data: archives,
  });
});

exports.getArchive = asyncHandler(async (req, res, next) => {
  const archive = await Archive.findById(req.params.id).populate('author', 'name avatar');
  if (!archive) return next(new ErrorResponse('Archive not found', 404));

  archive.views += 1;
  await archive.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: archive });
});

exports.createArchive = asyncHandler(async (req, res, next) => {
  req.body.author = req.user.id;
  if (req.user.role === 'admin') req.body.approvalStatus = 'approved';

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, 'cultural-heritage/archives', {
      resource_type: 'auto',
    });
    req.body.file = {
      public_id: result.public_id,
      url: result.secure_url,
      format: result.format,
      size: result.bytes,
    };
  }

  const archive = await Archive.create(req.body);
  res.status(201).json({ success: true, data: archive });
});

exports.updateArchive = asyncHandler(async (req, res, next) => {
  let archive = await Archive.findById(req.params.id);
  if (!archive) return next(new ErrorResponse('Archive not found', 404));

  if (archive.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  archive = await Archive.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json({ success: true, data: archive });
});

exports.deleteArchive = asyncHandler(async (req, res, next) => {
  const archive = await Archive.findById(req.params.id);
  if (!archive) return next(new ErrorResponse('Archive not found', 404));

  if (archive.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  await archive.deleteOne();
  res.status(200).json({ success: true, message: 'Archive deleted' });
});

exports.downloadArchive = asyncHandler(async (req, res, next) => {
  const archive = await Archive.findById(req.params.id);
  if (!archive) return next(new ErrorResponse('Archive not found', 404));

  archive.downloads += 1;
  await archive.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, downloadUrl: archive.file.url });
});
