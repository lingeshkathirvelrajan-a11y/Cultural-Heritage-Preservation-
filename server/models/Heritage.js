const mongoose = require('mongoose');

const HeritageSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Heritage name is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'] },
    history: { type: String },
    architecture: { type: String },
    constructionYear: { type: Number },
    location: {
      address: String,
      district: String,
      state: String,
      country: { type: String, default: 'India' },
      coordinates: {
        latitude: { type: Number },
        longitude: { type: Number },
      },
    },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    unescoStatus: { type: Boolean, default: false },
    images: [
      {
        public_id: String,
        url: String,
        caption: String,
      },
    ],
    videos: [
      {
        url: String,
        title: String,
        type: { type: String, enum: ['youtube', 'upload'], default: 'youtube' },
      },
    ],
    virtualTourUrl: String,
    tags: [String],
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    rejectionReason: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: Date,
    views: { type: Number, default: 0 },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    averageRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    nearbyAttractions: [String],
    openingHours: String,
    entryFee: String,
    contactInfo: {
      phone: String,
      email: String,
      website: String,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Virtual for comments
HeritageSchema.virtual('comments', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'heritage',
  justOne: false,
});

// Index for search
HeritageSchema.index({ name: 'text', description: 'text', 'location.state': 'text', 'location.district': 'text' });

module.exports = mongoose.model('Heritage', HeritageSchema);
