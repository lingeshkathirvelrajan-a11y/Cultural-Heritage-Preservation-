const mongoose = require('mongoose');

const MuseumSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    location: {
      address: String,
      district: String,
      state: String,
      country: { type: String, default: 'India' },
      coordinates: {
        latitude: Number,
        longitude: Number,
      },
    },
    openingHours: {
      monday: String,
      tuesday: String,
      wednesday: String,
      thursday: String,
      friday: String,
      saturday: String,
      sunday: String,
      holidays: String,
    },
    ticketPrice: {
      adult: Number,
      child: Number,
      foreign: Number,
      free: { type: Boolean, default: false },
    },
    gallery: [
      {
        public_id: String,
        url: String,
        caption: String,
      },
    ],
    contact: {
      phone: String,
      email: String,
      website: String,
    },
    category: String,
    established: Number,
    collections: [String],
    facilities: [String],
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isFeatured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

MuseumSchema.index({ name: 'text', 'location.state': 'text', 'location.district': 'text' });

module.exports = mongoose.model('Museum', MuseumSchema);
