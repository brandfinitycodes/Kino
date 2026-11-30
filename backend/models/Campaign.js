const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  brandId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BrandProfile',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  niche: {
    type: String,
    enum: ['Tech', 'Lifestyle', 'Fashion', 'Food', 'Travel', 'Gaming', 'Beauty', 'Finance', 'Health', 'Other'],
    required: true
  },
  budget: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'paused', 'completed', 'inactive'],
    default: 'active'
  },
  moderationFeedback: {
    type: String,
    default: ''
  },

  requirements: [{
    type: String
  }],
  campaignType: {
    type: String,
    enum: ['digital', 'ugc'],
    default: 'digital'
  },
  productRequirement: {
    type: String,
    enum: ['none', 'physical_shipment'],
    default: 'none'
  },
  productDetails: {
    productName: { type: String, default: '' },
    productValue: { type: Number, default: 0 },
    requiresReturn: { type: Boolean, default: false },
    returnAddress: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zip: { type: String, default: '' },
      country: { type: String, default: '' }
    }
  }
}, { timestamps: true });

campaignSchema.index({ status: 1 });
campaignSchema.index({ status: 1, createdAt: -1 });
campaignSchema.index({ brandId: 1 });
campaignSchema.index({ niche: 1 });
campaignSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Campaign', campaignSchema);
