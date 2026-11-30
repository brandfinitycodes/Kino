const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  originType: {
    type: String,
    enum: ['campaign', 'package'],
    default: 'campaign'
  },
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    sparse: true,
    unique: true
  },
  // Required for package deals to identify participants without an application
  brandId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BrandProfile'
  },
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CreatorProfile'
  },
  packageTier: {
    type: String,
    enum: ['basic', 'standard', 'premium']
  },
  packageSnapshot: {
    type: Object // Cloned snapshot of deliverables, days, and price at checkout
  },
  status: {
    type: String,
    enum: [
      'pending_payment',
      'awaiting_address',
      'awaiting_shipment',
      'product_in_transit',
      'in_progress',
      'paused',
      'in_review',
      'revision_requested',
      'awaiting_return_dispatch',
      'return_in_transit',
      'awaiting_clean_master',
      'pending_clearance',
      'completed',
      'disputed',
      'cancelled'
    ],
    default: 'pending_payment'
  },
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
  autoReleaseAt: {
    type: Date,
    default: null
  },
  deliverables: {
    isWatermarked: { type: Boolean, default: true },
    watermarkedUrl: { type: String, default: '' },
    cleanMasterUrl: { type: String, default: '' },
    submittedAt: { type: Date },
    approvedAt: { type: Date },
    masterDeliveredAt: { type: Date }
  },
  shippingDetails: {
    isPhysicalProduct: { type: Boolean, default: false },
    requiresReturn: { type: Boolean, default: false },
    productName: { type: String, default: '' },
    productValue: { type: Number, default: 0 },
    deliveryAddress: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zip: { type: String, default: '' },
      country: { type: String, default: '' },
      confirmedAt: { type: Date }
    },
    forwardShipment: {
      courierName: { type: String, default: '' },
      trackingNumber: { type: String, default: '' },
      trackingUrl: { type: String, default: '' },
      shippedAt: { type: Date },
      receivedAt: { type: Date }
    },
    returnShipment: {
      returnAddress: {
        street: { type: String, default: '' },
        city: { type: String, default: '' },
        state: { type: String, default: '' },
        zip: { type: String, default: '' },
        country: { type: String, default: '' }
      },
      courierName: { type: String, default: '' },
      trackingNumber: { type: String, default: '' },
      trackingUrl: { type: String, default: '' },
      shippedAt: { type: Date },
      receivedAt: { type: Date }
    }
  },
  budget: {
    type: Number,
    required: true
  },
  contentUrl: {
    type: String, // Google Drive link or similar for creator deliverables
    default: ''
  },
  brandAssetsUrl: {
    type: String, // Google Drive link or similar for brand requirements & raw video data
    default: ''
  },
  dealNotes: {
    type: String,
    default: ''
  },
  deadline: {
    type: Date
  },
  pauseDetails: {
    pausedBy: { type: String, enum: ['brand', 'creator'] },
    reason: { type: String, default: '' },
    pausedAt: { type: Date }
  },
  cancellationDetails: {
    cancelledBy: { type: String, enum: ['brand', 'creator'] },
    reason: { type: String, default: '' },
    refundedAmount: { type: Number, default: 0 },
    cancelledAt: { type: Date }
  },
  submittedAt: {
    type: Date
  },
  disputedAt: {
    type: Date
  },
  disputeReason: {
    type: String
  },
  platformFeePercentage: {
    type: Number
  },
  platformFeeAmount: {
    type: Number
  },
  invoiceUrl: {
    type: String
  },
  paymentDetails: {
    status: {
      type: String,
      enum: ['pending', 'funds_secured_held', 'escrow_held', 'released', 'refunded'],
      default: 'pending'
    },
    razorpayOrderId: {
      type: String
    },
    razorpayPaymentId: {
      type: String
    }
  }
}, { timestamps: true });

dealSchema.pre('validate', function() {
  if (this.status && typeof this.status === 'string') {
    this.status = this.status.replace('-', '_');
  }
  if (this.paymentDetails && this.paymentDetails.status === 'escrow_held') {
    this.paymentDetails.status = 'funds_secured_held';
  }
});

dealSchema.index({ creatorId: 1, status: 1 });
dealSchema.index({ brandId: 1, status: 1 });
dealSchema.index({ creatorId: 1, createdAt: -1 });
dealSchema.index({ brandId: 1, createdAt: -1 });
dealSchema.index({ creatorId: 1, status: 1, createdAt: -1 });
dealSchema.index({ brandId: 1, status: 1, createdAt: -1 });
dealSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Deal', dealSchema);
