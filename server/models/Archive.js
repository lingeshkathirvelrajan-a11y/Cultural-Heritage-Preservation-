const mongoose = require('mongoose');

const ArchiveSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: String,
    type: {
      type: String,
      enum: ['document', 'manuscript', 'book', 'research', 'audio', 'video', 'image', 'pdf'],
      required: true,
    },
    file: {
      public_id: String,
      url: String,
      format: String,
      size: Number,
    },
    thumbnail: {
      public_id: String,
      url: String,
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    relatedHeritage: { type: mongoose.Schema.Types.ObjectId, ref: 'Heritage' },
    tags: [String],
    language: String,
    period: String,
    source: String,
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    downloads: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Archive', ArchiveSchema);
