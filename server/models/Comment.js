const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, maxlength: [1000, 'Comment cannot exceed 1000 characters'] },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    heritage: { type: mongoose.Schema.Types.ObjectId, ref: 'Heritage' },
    museum: { type: mongoose.Schema.Types.ObjectId, ref: 'Museum' },
    festival: { type: mongoose.Schema.Types.ObjectId, ref: 'Festival' },
    rating: { type: Number, min: 1, max: 5 },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    isApproved: { type: Boolean, default: true },
    parentComment: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', CommentSchema);
