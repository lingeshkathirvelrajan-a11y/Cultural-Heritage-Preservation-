const Comment = require('../models/Comment');
const Heritage = require('../models/Heritage');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

exports.getComments = asyncHandler(async (req, res, next) => {
  const filter = {};
  if (req.query.heritage) filter.heritage = req.query.heritage;
  if (req.query.museum) filter.museum = req.query.museum;
  if (req.query.festival) filter.festival = req.query.festival;

  const comments = await Comment.find(filter)
    .populate('user', 'name avatar')
    .sort('-createdAt');

  res.status(200).json({ success: true, count: comments.length, data: comments });
});

exports.createComment = asyncHandler(async (req, res, next) => {
  req.body.user = req.user.id;
  const comment = await Comment.create(req.body);
  await comment.populate('user', 'name avatar');

  // Update average rating for heritage
  if (req.body.heritage && req.body.rating) {
    const allComments = await Comment.find({ heritage: req.body.heritage, rating: { $exists: true } });
    const avg = allComments.reduce((a, c) => a + c.rating, 0) / allComments.length;
    await Heritage.findByIdAndUpdate(req.body.heritage, {
      averageRating: Math.round(avg * 10) / 10,
      totalRatings: allComments.length,
    });
  }

  res.status(201).json({ success: true, data: comment });
});

exports.updateComment = asyncHandler(async (req, res, next) => {
  let comment = await Comment.findById(req.params.id);
  if (!comment) return next(new ErrorResponse('Comment not found', 404));

  if (comment.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  comment = await Comment.findByIdAndUpdate(req.params.id, { text: req.body.text }, { new: true }).populate('user', 'name avatar');
  res.status(200).json({ success: true, data: comment });
});

exports.deleteComment = asyncHandler(async (req, res, next) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return next(new ErrorResponse('Comment not found', 404));

  if (comment.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized', 403));
  }

  await comment.deleteOne();
  res.status(200).json({ success: true, message: 'Comment deleted' });
});
