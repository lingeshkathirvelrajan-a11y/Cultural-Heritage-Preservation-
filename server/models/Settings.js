const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema(
  {
    siteName: { type: String, default: 'Cultural Heritage Preservation Platform' },
    siteDescription: String,
    logo: { public_id: String, url: String },
    contactEmail: String,
    contactPhone: String,
    address: String,
    socialLinks: {
      facebook: String,
      twitter: String,
      instagram: String,
      youtube: String,
      linkedin: String,
    },
    maintenanceMode: { type: Boolean, default: false },
    allowRegistration: { type: Boolean, default: true },
    requireEmailVerification: { type: Boolean, default: false },
    autoApproveHeritage: { type: Boolean, default: false },
    maxUploadSize: { type: Number, default: 10 },
    allowedFileTypes: [String],
    newsletterEnabled: { type: Boolean, default: true },
    analyticsId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', SettingsSchema);
