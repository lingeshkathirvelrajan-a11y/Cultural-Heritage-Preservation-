const mongoose = require('mongoose');

const FestivalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    origin: String,
    traditions: [String],
    date: {
      startDate: Date,
      endDate: Date,
      recurring: { type: Boolean, default: true },
      frequency: String,
    },
    location: {
      city: String,
      state: String,
      country: { type: String, default: 'India' },
      coordinates: {
        latitude: Number,
        longitude: Number,
      },
    },
    gallery: [
      {
        public_id: String,
        url: String,
        caption: String,
      },
    ],
    culturalPractices: {
      dance: [String],
      music: [String],
      art: [String],
      cuisine: [String],
      traditionalClothing: [String],
      languages: [String],
      handicraft: [String],
      folklore: [String],
    },
    significance: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isFeatured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    tags: [String],
  },
  { timestamps: true }
);

FestivalSchema.index({ name: 'text', 'location.state': 'text', description: 'text' });

module.exports = mongoose.model('Festival', FestivalSchema);
