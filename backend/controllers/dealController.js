const mongoose = require('mongoose');
const Deal = require('../models/Deal');
const Application = require('../models/Application');
const CreatorProfile = require('../models/CreatorProfile');
const BrandProfile = require('../models/BrandProfile');
const Campaign = require('../models/Campaign');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const Notification = require('../models/Notification');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// Helper to resolve brand User ObjectId for notifications
const getBrandUserId = async (brandIdOrUser, deal) => {
  let targetId = brandIdOrUser || deal?.brandId;
  if (!targetId && deal?.applicationId) {
    const app = await Application.findById(deal.applicationId).populate('campaignId');
    targetId = app?.campaignId?.brandId;
  }
  if (!targetId) return null;
  const brandProfile = await BrandProfile.findById(targetId);
  if (brandProfile && brandProfile.userId) {
    return brandProfile.userId;
  }
  return targetId;
};

// Helper to resolve creator User ObjectId for notifications
const getCreatorUserId = async (creatorIdOrUser, deal) => {
  let targetId = creatorIdOrUser || deal?.creatorId;
  if (!targetId && deal?.applicationId) {
    const app = await Application.findById(deal.applicationId);
    targetId = app?.creatorId;
  }
  if (!targetId) return null;
  const creatorProfile = await CreatorProfile.findById(targetId);
  if (creatorProfile && creatorProfile.userId) {
    return creatorProfile.userId;
  }
  return targetId;
};

// Helper to resolve deal title for notifications
const getDealTitle = async (deal) => {
  if (deal.title) return deal.title;
  if (deal.originType === 'package' || (!deal.campaignId && !deal.applicationId)) {
    const tier = deal.packageTier ? deal.packageTier.charAt(0).toUpperCase() + deal.packageTier.slice(1) : 'Custom';
    return `${tier} Tier Package Order`;
  }
  if (deal.applicationId) {
    const app = await Application.findById(deal.applicationId).populate('campaignId');
    if (app?.campaignId?.title) return app.campaignId.title;
  }
  return 'Campaign Deal';
};

const createDeal = async (req, res) => {
  const { applicationId } = req.body;
  try {
    const application = await Application.findById(applicationId).populate('campaignId creatorId');
    if (!application) return res.status(404).json({ message: 'Application not found' });

    if (application.status !== 'confirmed_by_creator' && application.status !== 'accepted') {
      return res.status(400).json({ message: 'Creator must confirm or brand must accept the application before creating a deal.' });
    }

    const existingDeal = await Deal.findOne({ applicationId });
    if (existingDeal) return res.status(200).json(existingDeal);

    const campaign = application.campaignId;
    const isPhysical = campaign?.campaignType === 'ugc' && campaign?.productRequirement === 'physical_shipment';

    const deal = new Deal({ 
      applicationId,
      brandId: campaign?.brandId,
      creatorId: application.creatorId?._id || application.creatorId,
      budget: campaign?.budget || 0,
      campaignType: campaign?.campaignType || 'digital',
      productRequirement: campaign?.productRequirement || 'none',
      shippingDetails: {
        isPhysicalProduct: isPhysical,
        requiresReturn: Boolean(campaign?.productDetails?.requiresReturn),
        productName: campaign?.productDetails?.productName || '',
        productValue: campaign?.productDetails?.productValue || 0,
        returnShipment: {
          returnAddress: campaign?.productDetails?.returnAddress || {}
        }
      },
      status: 'pending_payment',
      paymentDetails: { status: 'pending' }
    });
    await deal.save();

    // Mark campaign as inactive if applicable
    if (application.campaignId && application.campaignId._id) {
      await Campaign.findByIdAndUpdate(application.campaignId._id, { status: 'inactive' });
    }

    // In-app Notification to Brand
    try {
      const brandProf = await BrandProfile.findById(application.campaignId?.brandId);
      if (brandProf?.userId) {
        const title = application.campaignId?.title || 'Campaign Deal';
        await Notification.create({
          userId: brandProf.userId,
          message: `Application accepted for "${title}". Payment is required to start work.`
        });
      }
    } catch (notifErr) {
      console.error('Notification Error (non-critical):', notifErr.message);
    }

    res.status(201).json(deal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPackageCheckout = async (req, res) => {
  return res.status(400).json({ 
    message: 'Direct packages have been discontinued. Please collaborate with creators through campaigns.' 
  });
};


const fundDeal = async (req, res) => {
  const { id } = req.params;
  const { brandAssetsUrl } = req.body;
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const deal = await Deal.findById(id).session(session);
    if (!deal) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Deal not found' });
    }

    if (brandAssetsUrl) {
      deal.brandAssetsUrl = brandAssetsUrl;
    }
    
    // 2. Identify Participants
    let creatorUserId, brandUserId;
    if (deal.brandId) {
      const brand = await BrandProfile.findById(deal.brandId).session(session);
      brandUserId = brand?.userId;
    }
    if (deal.creatorId) {
      const creator = await CreatorProfile.findById(deal.creatorId).session(session);
      creatorUserId = creator?.userId;
    }
    if ((!creatorUserId || !brandUserId) && deal.applicationId) {
      const app = await Application.findById(deal.applicationId).populate('creatorId campaignId').session(session);
      if (app) {
        if (!creatorUserId && app.creatorId) {
          const creator = await CreatorProfile.findById(app.creatorId._id || app.creatorId).session(session);
          creatorUserId = creator?.userId;
        }
        if (!brandUserId && app.campaignId) {
          const campaign = await Campaign.findById(app.campaignId._id || app.campaignId).session(session);
          if (campaign?.brandId) {
            const brand = await BrandProfile.findById(campaign.brandId).session(session);
            brandUserId = brand?.userId;
          }
        }
      }
    }

    if (!brandUserId) brandUserId = req.user.id;

    // 2.5 Wallet Check and Deduct for Brand
    let brandWallet = await Wallet.findOne({ userId: brandUserId }).session(session);
    if (!brandWallet) {
      brandWallet = new Wallet({ userId: brandUserId });
    }

    // 2.5 Calculate 5% Platform Charge for Brand
    const platformFeeRate = 0.05; // 5% platform fee
    const platformFee = Math.round(deal.budget * platformFeeRate);
    const totalDeduction = deal.budget + platformFee;

    if (brandWallet.balance < totalDeduction) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ 
        message: `Insufficient Coins. Required: 🪙${totalDeduction.toLocaleString()} (🪙${deal.budget.toLocaleString()} deal budget + 🪙${platformFee.toLocaleString()} 5% platform charge).` 
      });
    }

    // Deduct totalDeduction from balance, add deal.budget to fundsSecured
    brandWallet.balance -= totalDeduction;
    brandWallet.fundsSecured += deal.budget;
    await brandWallet.save({ session });

    // 3. Update Deal Status
    const isPhysical = deal.productRequirement === 'physical_shipment' || deal.shippingDetails?.isPhysicalProduct;
    if (isPhysical) {
      deal.status = 'awaiting_address';
    } else {
      deal.status = 'in_progress';
      if (!deal.deadline) {
        deal.deadline = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
      }
    }
    deal.paymentDetails.status = 'funds_secured_held';
    await deal.save({ session });

    // 4. Wallet Update for Creator
    if (creatorUserId) {
      let creatorWallet = await Wallet.findOne({ userId: creatorUserId }).session(session);
      if (!creatorWallet) creatorWallet = new Wallet({ userId: creatorUserId });
      creatorWallet.fundsSecured += deal.budget;
      await creatorWallet.save({ session });

      const creatorTx = new Transaction({
        userId: creatorUserId,
        amount: deal.budget,
        type: 'funds_secured_hold',
        status: 'completed',
        description: `Funds-secured hold for Deal #${deal._id}`,
        relatedDealId: deal._id
      });
      await creatorTx.save({ session });
    }

    // 5. Create Brand Transaction Records (Budget Hold + 5% Fee)
    const brandTx = new Transaction({
      userId: brandUserId,
      amount: -deal.budget,
      type: 'funds_secured_hold',
      status: 'completed',
      description: `Funds-secured hold for Deal #${deal._id}`,
      relatedDealId: deal._id
    });
    await brandTx.save({ session });

    if (platformFee > 0) {
      const feeTx = new Transaction({
        userId: brandUserId,
        amount: -platformFee,
        type: 'platform_fee_deducted',
        status: 'completed',
        description: `5% Platform charge for funding Deal #${deal._id}`,
        relatedDealId: deal._id
      });
      await feeTx.save({ session });
    }

    // 6. Trigger Chat Creation
    const Conversation = require('../models/Conversation');
    const Message = require('../models/Message');

    const existingConversation = await Conversation.findOne({ dealId: deal._id }).session(session);
    if (!existingConversation && creatorUserId && brandUserId) {
      const conversation = new Conversation({
        dealId: deal._id,
        participants: [brandUserId, creatorUserId],
        participantModel: 'User'
      });
      await conversation.save({ session });

      const welcome = new Message({
        conversationId: conversation._id,
        senderId: brandUserId,
        content: "Payment secured. Chat is now active for this collaboration."
      });
      await welcome.save({ session });
    }

    await session.commitTransaction();
    session.endSession();

    // 7. Send Notifications (after transaction commit)
    try {
      const dealTitle = await getDealTitle(deal);
      if (isPhysical) {
        if (creatorUserId) {
          await Notification.create({
            userId: creatorUserId,
            message: `Brand funded 🪙${deal.budget.toLocaleString()} for "${dealTitle}". Please confirm your delivery address to receive the product!`
          });
        }
        if (brandUserId) {
          await Notification.create({
            userId: brandUserId,
            message: `Escrow locked for "${dealTitle}". Waiting for creator to confirm delivery address.`
          });
        }
      } else {
        if (creatorUserId) {
          await Notification.create({
            userId: creatorUserId,
            message: `Payment of 🪙${deal.budget.toLocaleString()} secured for deal "${dealTitle}". You can now begin work!`
          });
        }
        if (brandUserId) {
          await Notification.create({
            userId: brandUserId,
            message: `Payment of 🪙${deal.budget.toLocaleString()} locked in escrow for deal "${dealTitle}". Deal is now in progress.`
          });
        }
      }
    } catch (notifErr) {
      console.error("Notification Error (non-critical):", notifErr.message);
    }

    res.json({ message: 'Payment simulated. Wallet updated.', deal });
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    console.error("Payment Simulation Error:", error);
    res.status(500).json({ message: error.message });
  }
};

const submitContent = async (req, res) => {
  const { id } = req.params;
  const { contentUrl, isWatermarked = true } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'in_progress' && deal.status !== 'revision_requested') {
      return res.status(400).json({ message: 'Cannot submit content at this stage.' });
    }

    deal.contentUrl = contentUrl;
    if (!deal.deliverables) deal.deliverables = {};
    deal.deliverables.isWatermarked = Boolean(isWatermarked);
    deal.deliverables.watermarkedUrl = contentUrl;
    deal.deliverables.submittedAt = new Date();

    deal.status = 'in_review';
    deal.submittedAt = new Date();
    // 10-day auto-release timer
    deal.autoReleaseAt = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);
    await deal.save();

    // Send Notification to Brand
    try {
      const brandUserId = await getBrandUserId(deal.brandId, deal);
      if (brandUserId) {
        const dealTitle = await getDealTitle(deal);
        await Notification.create({
          userId: brandUserId,
          message: `Deliverables (${isWatermarked ? 'Watermarked Preview' : 'Preview'}) submitted for deal "${dealTitle}". Please review within 10 days.`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error (non-critical):", notifErr.message);
    }

    res.json({ message: 'Content submitted for review.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper to release funds securely in a transaction
const releaseDealFundsHelper = async (deal, session, creatorUserId, brandUserId) => {
  deal.status = 'completed';
  deal.paymentDetails.status = 'released';
  deal.autoReleaseAt = null;

  const PlatformConfig = require('../models/PlatformConfig');
  let config = await PlatformConfig.findOne().session(session);
  let feePercentage = config ? (config.platformFeePercentage || 0) : 0;
  const platformFeeAmount = (deal.budget * feePercentage) / 100;
  const finalPayoutAmount = deal.budget - platformFeeAmount;

  deal.platformFeePercentage = feePercentage;
  deal.platformFeeAmount = platformFeeAmount;

  if (creatorUserId) {
    let creatorWallet = await Wallet.findOne({ userId: creatorUserId }).session(session);
    if (!creatorWallet) creatorWallet = new Wallet({ userId: creatorUserId });

    creatorWallet.fundsSecured = Math.max(0, (creatorWallet.fundsSecured || 0) - deal.budget);
    creatorWallet.balance = (creatorWallet.balance || 0) + finalPayoutAmount;
    creatorWallet.totalEarned = (creatorWallet.totalEarned || 0) + finalPayoutAmount;
    await creatorWallet.save({ session });

    const payoutTx = new Transaction({
      userId: creatorUserId,
      amount: finalPayoutAmount,
      type: 'credit',
      status: 'completed',
      description: `Payout released for Deal #${deal._id}`,
      relatedDealId: deal._id
    });
    await payoutTx.save({ session });
  }

  if (brandUserId) {
    let brandWallet = await Wallet.findOne({ userId: brandUserId }).session(session);
    if (brandWallet) {
      brandWallet.fundsSecured = Math.max(0, (brandWallet.fundsSecured || 0) - deal.budget);
      await brandWallet.save({ session });

      const releaseTx = new Transaction({
        userId: brandUserId,
        amount: deal.budget,
        type: 'funds_secured_release',
        status: 'completed',
        description: `Funds-secured released to Creator for Deal #${deal._id}`,
        relatedDealId: deal._id
      });
      await releaseTx.save({ session });
    }
  }
};

const resolveDealParticipants = async (deal, session = null) => {
  let creatorUserId = null;
  let brandUserId = null;

  if (deal.brandId) {
    const brand = session 
      ? await BrandProfile.findById(deal.brandId).session(session) 
      : await BrandProfile.findById(deal.brandId);
    brandUserId = brand?.userId;
  }
  if (deal.creatorId) {
    const creator = session 
      ? await CreatorProfile.findById(deal.creatorId).session(session) 
      : await CreatorProfile.findById(deal.creatorId);
    creatorUserId = creator?.userId;
  }
  if ((!creatorUserId || !brandUserId) && deal.applicationId) {
    const app = session 
      ? await Application.findById(deal.applicationId).populate('creatorId campaignId').session(session) 
      : await Application.findById(deal.applicationId).populate('creatorId campaignId');
    if (app) {
      if (!creatorUserId && app.creatorId) {
        const creator = session 
          ? await CreatorProfile.findById(app.creatorId._id || app.creatorId).session(session) 
          : await CreatorProfile.findById(app.creatorId._id || app.creatorId);
        creatorUserId = creator?.userId;
      }
      if (!brandUserId && app.campaignId) {
        const campaign = session 
          ? await Campaign.findById(app.campaignId._id || app.campaignId).session(session) 
          : await Campaign.findById(app.campaignId._id || app.campaignId);
        if (campaign?.brandId) {
          const brand = session 
            ? await BrandProfile.findById(campaign.brandId).session(session) 
            : await BrandProfile.findById(campaign.brandId);
          brandUserId = brand?.userId;
        }
      }
    }
  }
  return { creatorUserId, brandUserId };
};

const reviewContent = async (req, res) => {
  const { id } = req.params;
  const { action } = req.body; // 'approve' or 'reject'
  
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const deal = await Deal.findById(id).session(session);
    if (!deal) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Deal not found' });
    }
    
    if (deal.status !== 'in_review') {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Deal is not waiting for review.' });
    }

    const { creatorUserId, brandUserId } = await resolveDealParticipants(deal, session);

    if (action === 'approve') {
      if (!deal.deliverables) deal.deliverables = {};
      deal.deliverables.approvedAt = new Date();
      deal.autoReleaseAt = null;

      const requiresReturn = Boolean(deal.shippingDetails?.requiresReturn);
      const isWatermarked = Boolean(deal.deliverables?.isWatermarked);

      if (requiresReturn) {
        deal.status = 'awaiting_return_dispatch';
      } else if (isWatermarked && !deal.deliverables?.cleanMasterUrl) {
        deal.status = 'awaiting_clean_master';
      } else {
        await releaseDealFundsHelper(deal, session, creatorUserId, brandUserId);
      }
    } else if (action === 'reject') {
      deal.status = 'revision_requested';
      deal.autoReleaseAt = null;
    } else {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Invalid action.' });
    }

    await deal.save({ session });
    await session.commitTransaction();
    session.endSession();

    // Send Notifications (after transaction commit)
    try {
      const dealTitle = await getDealTitle(deal);
      const cUserId = creatorUserId || (await getCreatorUserId(deal.creatorId, deal));
      const bUserId = brandUserId || (await getBrandUserId(deal.brandId, deal));

      if (action === 'approve') {
        const requiresReturn = Boolean(deal.shippingDetails?.requiresReturn);
        const isWatermarked = Boolean(deal.deliverables?.isWatermarked);

        if (requiresReturn) {
          if (cUserId) {
            await Notification.create({
              userId: cUserId,
              message: `Draft approved for "${dealTitle}"! Please ship the physical product back to the brand to release your escrow payment.`
            });
          }
          if (bUserId) {
            await Notification.create({
              userId: bUserId,
              message: `You approved the video draft for "${dealTitle}". Waiting for creator to dispatch product return.`
            });
          }
        } else if (isWatermarked && !deal.deliverables?.cleanMasterUrl) {
          if (cUserId) {
            await Notification.create({
              userId: cUserId,
              message: `Draft approved for "${dealTitle}"! Please submit the unwatermarked final master link to complete the deal and claim your coins.`
            });
          }
          if (bUserId) {
            await Notification.create({
              userId: bUserId,
              message: `You approved the preview for "${dealTitle}". Creator has been prompted to upload the clean master file.`
            });
          }
        } else {
          if (cUserId) {
            await Notification.create({
              userId: cUserId,
              message: `Congratulations! Deliverables for deal "${dealTitle}" were approved and 🪙${deal.budget.toLocaleString()} Coins have been credited to your wallet!`
            });
          }
          if (bUserId) {
            await Notification.create({
              userId: bUserId,
              message: `You approved deliverables for deal "${dealTitle}". 🪙${deal.budget.toLocaleString()} released to creator.`
            });
          }
        }
      } else if (action === 'reject') {
        if (cUserId) {
          await Notification.create({
            userId: cUserId,
            message: `Revisions requested for deal "${dealTitle}". Please check requirements and re-submit.`
          });
        }
      }
    } catch (notifErr) {
      console.error("Notification Error (non-critical):", notifErr.message);
    }

    res.json({ message: `Content ${action}ed successfully.`, deal });
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    console.error("Review Content Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// 1. Creator confirms shipping address
const confirmShippingAddress = async (req, res) => {
  const { id } = req.params;
  const { street, city, state, zip, country } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'awaiting_address') {
      return res.status(400).json({ message: 'Address confirmation is not pending for this deal.' });
    }

    if (!street || !city || !state || !zip) {
      return res.status(400).json({ message: 'Please provide full address details (street, city, state, zip).' });
    }

    if (!deal.shippingDetails) deal.shippingDetails = {};
    deal.shippingDetails.deliveryAddress = {
      street,
      city,
      state,
      zip,
      country: country || 'India',
      confirmedAt: new Date()
    };
    deal.status = 'awaiting_shipment';
    await deal.save();

    // Optionally update CreatorProfile default shippingAddress if empty
    try {
      if (deal.creatorId) {
        const creatorProf = await CreatorProfile.findById(deal.creatorId);
        if (creatorProf && (!creatorProf.shippingAddress || !creatorProf.shippingAddress.street)) {
          creatorProf.shippingAddress = { street, city, state, zip, country: country || 'India' };
          await creatorProf.save();
        }
      }
    } catch (e) {
      console.error("Auto-sync shipping address error:", e.message);
    }

    // Notify brand that creator confirmed address
    try {
      const brandUserId = await getBrandUserId(deal.brandId, deal);
      if (brandUserId) {
        const dealTitle = await getDealTitle(deal);
        await Notification.create({
          userId: brandUserId,
          message: `Creator confirmed delivery address for "${dealTitle}". Please dispatch the product and enter tracking details.`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error:", notifErr.message);
    }

    res.json({ message: 'Shipping address confirmed. Waiting for brand to dispatch product.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Brand dispatches physical product
const dispatchProduct = async (req, res) => {
  const { id } = req.params;
  const { courierName, trackingNumber, trackingUrl } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'awaiting_shipment') {
      return res.status(400).json({ message: 'Product cannot be dispatched at this stage.' });
    }

    if (!courierName || !trackingNumber) {
      return res.status(400).json({ message: 'Please provide courier partner name and tracking number / AWB.' });
    }

    if (!deal.shippingDetails) deal.shippingDetails = {};
    deal.shippingDetails.forwardShipment = {
      courierName,
      trackingNumber,
      trackingUrl: trackingUrl || '',
      shippedAt: new Date()
    };
    deal.status = 'product_in_transit';
    await deal.save();

    // Notify creator that product was shipped
    try {
      const creatorUserId = await getCreatorUserId(deal.creatorId, deal);
      if (creatorUserId) {
        const dealTitle = await getDealTitle(deal);
        await Notification.create({
          userId: creatorUserId,
          message: `📦 Product dispatched via ${courierName} (AWB: ${trackingNumber}) for "${dealTitle}". Deal clock will start when you confirm receipt!`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error:", notifErr.message);
    }

    res.json({ message: 'Product marked as dispatched.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Creator confirms product received
const confirmProductReceived = async (req, res) => {
  const { id } = req.params;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'product_in_transit') {
      return res.status(400).json({ message: 'Product is not currently in transit.' });
    }

    if (!deal.shippingDetails) deal.shippingDetails = {};
    if (!deal.shippingDetails.forwardShipment) deal.shippingDetails.forwardShipment = {};
    deal.shippingDetails.forwardShipment.receivedAt = new Date();
    
    // Now start the deal timer!
    deal.status = 'in_progress';
    const shootDays = 5; // default 5 days
    deal.deadline = new Date(Date.now() + shootDays * 24 * 60 * 60 * 1000);
    await deal.save();

    // Notify brand that creator received the product
    try {
      const brandUserId = await getBrandUserId(deal.brandId, deal);
      if (brandUserId) {
        const dealTitle = await getDealTitle(deal);
        await Notification.create({
          userId: brandUserId,
          message: `Creator confirmed receipt of product for "${dealTitle}". The production timer is now active!`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error:", notifErr.message);
    }

    res.json({ message: 'Product received confirmed! Production countdown is now active.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Creator dispatches product return
const dispatchReturn = async (req, res) => {
  const { id } = req.params;
  const { courierName, trackingNumber, trackingUrl } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'awaiting_return_dispatch') {
      return res.status(400).json({ message: 'Return dispatch is not pending for this deal.' });
    }

    if (!courierName || !trackingNumber) {
      return res.status(400).json({ message: 'Please provide return courier partner and tracking AWB.' });
    }

    if (!deal.shippingDetails) deal.shippingDetails = {};
    if (!deal.shippingDetails.returnShipment) deal.shippingDetails.returnShipment = {};
    deal.shippingDetails.returnShipment.courierName = courierName;
    deal.shippingDetails.returnShipment.trackingNumber = trackingNumber;
    deal.shippingDetails.returnShipment.trackingUrl = trackingUrl || '';
    deal.shippingDetails.returnShipment.shippedAt = new Date();

    deal.status = 'return_in_transit';
    // 10-day auto-release timer
    deal.autoReleaseAt = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);
    await deal.save();

    // Notify brand that return is in transit
    try {
      const brandUserId = await getBrandUserId(deal.brandId, deal);
      if (brandUserId) {
        const dealTitle = await getDealTitle(deal);
        await Notification.create({
          userId: brandUserId,
          message: `📦 Return parcel dispatched by creator via ${courierName} (AWB: ${trackingNumber}) for "${dealTitle}". Please confirm receipt within 10 days.`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error:", notifErr.message);
    }

    res.json({ message: 'Return shipment dispatched. Brand has 10 days to confirm receipt.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Brand confirms return received
const confirmReturnReceived = async (req, res) => {
  const { id } = req.params;
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const deal = await Deal.findById(id).session(session);
    if (!deal) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Deal not found' });
    }
    if (deal.status !== 'return_in_transit') {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Return is not currently in transit.' });
    }

    if (!deal.shippingDetails) deal.shippingDetails = {};
    if (!deal.shippingDetails.returnShipment) deal.shippingDetails.returnShipment = {};
    deal.shippingDetails.returnShipment.receivedAt = new Date();
    deal.autoReleaseAt = null;

    const { creatorUserId, brandUserId } = await resolveDealParticipants(deal, session);
    const isWatermarked = Boolean(deal.deliverables?.isWatermarked);

    if (isWatermarked && !deal.deliverables?.cleanMasterUrl) {
      deal.status = 'awaiting_clean_master';
    } else {
      await releaseDealFundsHelper(deal, session, creatorUserId, brandUserId);
    }

    await deal.save({ session });
    await session.commitTransaction();
    session.endSession();

    // Notify creator
    try {
      const dealTitle = await getDealTitle(deal);
      const cUserId = creatorUserId || (await getCreatorUserId(deal.creatorId, deal));
      if (cUserId) {
        if (deal.status === 'awaiting_clean_master') {
          await Notification.create({
            userId: cUserId,
            message: `Brand confirmed return receipt for "${dealTitle}". Please upload your final clean unwatermarked master file to release funds!`
          });
        } else {
          await Notification.create({
            userId: cUserId,
            message: `Brand confirmed return receipt for "${dealTitle}". 🪙${deal.budget.toLocaleString()} released to your wallet!`
          });
        }
      }
    } catch (notifErr) {
      console.error("Notification Error:", notifErr.message);
    }

    res.json({ message: 'Return receipt confirmed.', deal });
  } catch (error) {
    if (session.inTransaction()) await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: error.message });
  }
};

// 6. Creator submits clean unwatermarked master file
const submitCleanMaster = async (req, res) => {
  const { id } = req.params;
  const { cleanMasterUrl } = req.body;

  if (!cleanMasterUrl) {
    return res.status(400).json({ message: 'Please provide the link to the unwatermarked clean master deliverable.' });
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const deal = await Deal.findById(id).session(session);
    if (!deal) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Deal not found' });
    }
    if (deal.status !== 'awaiting_clean_master') {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Deal is not waiting for final clean master.' });
    }

    if (!deal.deliverables) deal.deliverables = {};
    deal.deliverables.cleanMasterUrl = cleanMasterUrl;
    deal.deliverables.masterDeliveredAt = new Date();
    deal.contentUrl = cleanMasterUrl; // Sync for backwards compatibility

    const { creatorUserId, brandUserId } = await resolveDealParticipants(deal, session);
    await releaseDealFundsHelper(deal, session, creatorUserId, brandUserId);

    await deal.save({ session });
    await session.commitTransaction();
    session.endSession();

    // Notifications
    try {
      const dealTitle = await getDealTitle(deal);
      const cUserId = creatorUserId || (await getCreatorUserId(deal.creatorId, deal));
      const bUserId = brandUserId || (await getBrandUserId(deal.brandId, deal));

      if (cUserId) {
        await Notification.create({
          userId: cUserId,
          message: `Clean master delivered for "${dealTitle}"! 🪙${deal.budget.toLocaleString()} released to your wallet.`
        });
      }
      if (bUserId) {
        await Notification.create({
          userId: bUserId,
          message: `Creator delivered the clean unwatermarked master file for "${dealTitle}". Deal is completed!`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error:", notifErr.message);
    }

    res.json({ message: 'Clean master delivered and funds released.', deal });
  } catch (error) {
    if (session.inTransaction()) await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: error.message });
  }
};

// 7. Universal 10-Day Auto-Release Sweeper
const checkAutoReleaseDeals = async () => {
  try {
    const now = new Date();
    const expiredDeals = await Deal.find({
      autoReleaseAt: { $lte: now },
      status: { $in: ['in_review', 'return_in_transit'] }
    });

    for (const deal of expiredDeals) {
      const session = await mongoose.startSession();
      session.startTransaction();
      try {
        const { creatorUserId, brandUserId } = await resolveDealParticipants(deal, session);
        const dealTitle = await getDealTitle(deal);

        if (deal.status === 'in_review') {
          // 10-day auto-approval of deliverables
          if (!deal.deliverables) deal.deliverables = {};
          deal.deliverables.approvedAt = new Date();
          deal.autoReleaseAt = null;

          const requiresReturn = Boolean(deal.shippingDetails?.requiresReturn);
          const isWatermarked = Boolean(deal.deliverables?.isWatermarked);

          if (requiresReturn) {
            deal.status = 'awaiting_return_dispatch';
          } else if (isWatermarked && !deal.deliverables?.cleanMasterUrl) {
            deal.status = 'awaiting_clean_master';
          } else {
            await releaseDealFundsHelper(deal, session, creatorUserId, brandUserId);
          }

          await deal.save({ session });
          await session.commitTransaction();
          session.endSession();

          if (creatorUserId) {
            await Notification.create({
              userId: creatorUserId,
              message: `⚡ 10-Day Auto-Approval: Deliverables for "${dealTitle}" were automatically approved due to brand inactivity.`
            });
          }
        } else if (deal.status === 'return_in_transit') {
          // 10-day auto-release of return parcel
          if (!deal.shippingDetails) deal.shippingDetails = {};
          if (!deal.shippingDetails.returnShipment) deal.shippingDetails.returnShipment = {};
          deal.shippingDetails.returnShipment.receivedAt = new Date();
          deal.autoReleaseAt = null;

          const isWatermarked = Boolean(deal.deliverables?.isWatermarked);
          if (isWatermarked && !deal.deliverables?.cleanMasterUrl) {
            deal.status = 'awaiting_clean_master';
          } else {
            await releaseDealFundsHelper(deal, session, creatorUserId, brandUserId);
          }

          await deal.save({ session });
          await session.commitTransaction();
          session.endSession();

          if (creatorUserId) {
            await Notification.create({
              userId: creatorUserId,
              message: `⚡ 10-Day Auto-Release: Return for "${dealTitle}" was automatically confirmed and payment released.`
            });
          }
        }
      } catch (dealErr) {
        if (session.inTransaction()) await session.abortTransaction();
        session.endSession();
        console.error(`Auto-release error on deal ${deal._id}:`, dealErr.message);
      }
    }
  } catch (err) {
    console.error("checkAutoReleaseDeals error:", err.message);
  }
};

const getUserDeals = async (req, res) => {
  try {
    const queryConditions = [];

    if (req.user.role === 'creator') {
      // Run profile lookup and direct userId applications in parallel
      const [creatorProfile, directApplications] = await Promise.all([
        CreatorProfile.findOne({ userId: req.user.id }).select('_id').lean(),
        Application.find({ creatorId: req.user.id }).select('_id').lean()
      ]);

      const possibleCreatorIds = [req.user.id];
      const applicationIdSet = new Set(directApplications.map(a => String(a._id)));

      if (creatorProfile) {
        possibleCreatorIds.push(creatorProfile._id);
        if (String(creatorProfile._id) !== String(req.user.id)) {
          const profileApplications = await Application.find({ creatorId: creatorProfile._id }).select('_id').lean();
          profileApplications.forEach(a => applicationIdSet.add(String(a._id)));
        }
      }

      queryConditions.push({ creatorId: { $in: possibleCreatorIds } });
      if (applicationIdSet.size > 0) {
        queryConditions.push({ applicationId: { $in: Array.from(applicationIdSet) } });
      }
    } else {
      // Run brand profile lookup and direct userId campaigns in parallel
      const [brandProfiles, directCampaigns] = await Promise.all([
        BrandProfile.find({ userId: req.user.id }).select('_id').lean(),
        Campaign.find({ brandId: req.user.id }).select('_id').lean()
      ]);

      const brandProfileIds = brandProfiles.map(b => b._id);
      const possibleBrandIds = [...brandProfileIds, req.user.id];
      queryConditions.push({ brandId: { $in: possibleBrandIds } });

      const campaignIdSet = new Set(directCampaigns.map(c => String(c._id)));
      if (brandProfileIds.length > 0) {
        const profileCampaigns = await Campaign.find({ brandId: { $in: brandProfileIds } }).select('_id').lean();
        profileCampaigns.forEach(c => campaignIdSet.add(String(c._id)));
      }

      const campaignIds = Array.from(campaignIdSet);
      if (campaignIds.length > 0) {
        const applications = await Application.find({ campaignId: { $in: campaignIds } }).select('_id').lean();
        const applicationIds = applications.map(a => a._id);
        if (applicationIds.length > 0) {
          queryConditions.push({ applicationId: { $in: applicationIds } });
        }
      }
    }

    if (queryConditions.length === 0) return res.json([]);

    const deals = await Deal.find({ $or: queryConditions })
      .sort({ createdAt: -1 })
      .populate({
        path: 'applicationId',
        select: 'campaignId creatorId status message',
        populate: [
          { path: 'campaignId', select: 'title budget requirements requirementsLink niche brandId' },
          { path: 'creatorId', select: 'name profilePicture userId', populate: { path: 'userId', select: 'name email profilePicture' } }
        ]
      })
      .populate({
        path: 'creatorId',
        select: 'name profilePicture userId niche',
        populate: { path: 'userId', select: 'name email profilePicture' }
      })
      .populate({
        path: 'brandId',
        select: 'businessName logo userId industry location',
        populate: { path: 'userId', select: 'name email' }
      })
      .lean();

    res.json(deals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateDealStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    deal.status = status;
    await deal.save();

    try {
      let creatorUserId, brandUserId;
      if (deal.originType === 'package') {
        const creator = await CreatorProfile.findById(deal.creatorId);
        const brand = await BrandProfile.findById(deal.brandId);
        creatorUserId = creator?.userId;
        brandUserId = brand?.userId;
      } else if (deal.applicationId) {
        const app = await Application.findById(deal.applicationId).populate('creatorId campaignId');
        if (app) {
          const creator = await CreatorProfile.findById(app.creatorId?._id || app.creatorId);
          const brand = await BrandProfile.findById(app.campaignId?.brandId);
          creatorUserId = creator?.userId;
          brandUserId = brand?.userId;
        }
      }
      const dealTitle = await getDealTitle(deal);
      const readableStatus = status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      if (creatorUserId) {
        await Notification.create({
          userId: creatorUserId,
          message: `Deal status for "${dealTitle}" updated to ${readableStatus}.`
        });
      }
      if (brandUserId) {
        await Notification.create({
          userId: brandUserId,
          message: `Deal status for "${dealTitle}" updated to ${readableStatus}.`
        });
      }
    } catch (notifErr) {
      console.error("Notification Error (non-critical):", notifErr.message);
    }

    res.json(deal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitDeliverables = async (req, res) => {
  const { id } = req.params;
  const { link } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    deal.contentUrl = link;
    await deal.save();
    res.json(deal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const fileDispute = async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status === 'completed' || deal.status === 'disputed') {
      return res.status(400).json({ message: 'Deal cannot be disputed at this stage.' });
    }

    const isDeliverableSubmitted = Boolean(
      deal.contentUrl || 
      deal.submittedAt || 
      ['in_review', 'revision_requested', 'pending_clearance'].includes(deal.status)
    );
    if (!isDeliverableSubmitted) {
      return res.status(400).json({ message: 'A dispute can only be filed after deliverables have been submitted.' });
    }

    deal.status = 'disputed';
    deal.disputeReason = reason;
    deal.disputedAt = new Date();
    await deal.save();

    try {
      let creatorUserId, brandUserId;
      if (deal.originType === 'package') {
        const creator = await CreatorProfile.findById(deal.creatorId);
        const brand = await BrandProfile.findById(deal.brandId);
        creatorUserId = creator?.userId;
        brandUserId = brand?.userId;
      } else if (deal.applicationId) {
        const app = await Application.findById(deal.applicationId).populate('creatorId campaignId');
        if (app) {
          const creator = await CreatorProfile.findById(app.creatorId?._id || app.creatorId);
          const brand = await BrandProfile.findById(app.campaignId?.brandId);
          creatorUserId = creator?.userId;
          brandUserId = brand?.userId;
        }
      }

      const dealTitle = await getDealTitle(deal);
      const recipientId = req.user.id.toString() === creatorUserId?.toString() ? brandUserId : creatorUserId;
      if (recipientId) {
        await Notification.create({
          userId: recipientId,
          message: `A dispute has been filed for deal "${dealTitle}". Reason: ${reason}`
        });
      }

      // Record dispute notice directly into the deal chat
      let conversation = await Conversation.findOne({ dealId: deal._id });
      if (!conversation) {
        conversation = new Conversation({
          dealId: deal._id,
          participants: [deal.brandId, deal.creatorId].filter(Boolean),
          participantModel: 'User'
        });
        await conversation.save();
      }

      const disputeNotice = new Message({
        conversationId: conversation._id,
        senderId: req.user.id,
        content: `🚨 DISPUTE OFFICIALLY FILED by ${req.user.role === 'brand' ? 'Brand' : 'Creator'}:\n"${reason}"\n\nPlatform Administration has been granted arbitrator access to this chat to review deliverables and resolve this dispute.`
      });
      await disputeNotice.save();
      await disputeNotice.populate('senderId', 'name role email profilePicture');

      const io = req.app.get('socketio');
      if (io) {
        io.to(String(deal._id)).emit('receive_message', disputeNotice);
      }
    } catch (notifErr) {
      console.error("Dispute Notification/Chat Error (non-critical):", notifErr.message);
    }

    res.json({ message: 'Dispute filed successfully.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const pauseDeal = async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'in_progress') {
      return res.status(400).json({ message: 'Only in-progress deals can be paused.' });
    }

    deal.status = 'paused';
    deal.pauseDetails = {
      pausedBy: req.user.role,
      reason: reason || 'Paused by ' + (req.user.role === 'brand' ? 'Brand' : 'Creator'),
      pausedAt: new Date()
    };
    await deal.save();

    try {
      const dealTitle = await getDealTitle(deal);
      const creatorUserId = await getCreatorUserId(deal.creatorId, deal);
      const brandUserId = await getBrandUserId(deal.brandId, deal);
      const recipientId = req.user.id.toString() === creatorUserId?.toString() ? brandUserId : creatorUserId;
      const actorLabel = req.user.role === 'brand' ? 'Brand' : 'Creator';
      if (recipientId) {
        await Notification.create({
          userId: recipientId,
          message: `${actorLabel} paused deal "${dealTitle}". Reason: ${reason || 'Timeline temporarily on hold'}`
        });
      }
    } catch (notifErr) {
      console.error("Pause Deal Notification Error:", notifErr.message);
    }

    res.json({ message: 'Deal paused successfully.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const resumeDeal = async (req, res) => {
  const { id } = req.params;
  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });
    if (deal.status !== 'paused') {
      return res.status(400).json({ message: 'Only paused deals can be resumed.' });
    }

    deal.status = 'in_progress';
    deal.pauseDetails = undefined;
    await deal.save();

    try {
      const dealTitle = await getDealTitle(deal);
      const creatorUserId = await getCreatorUserId(deal.creatorId, deal);
      const brandUserId = await getBrandUserId(deal.brandId, deal);
      const recipientId = req.user.id.toString() === creatorUserId?.toString() ? brandUserId : creatorUserId;
      const actorLabel = req.user.role === 'brand' ? 'Brand' : 'Creator';
      if (recipientId) {
        await Notification.create({
          userId: recipientId,
          message: `${actorLabel} resumed deal "${dealTitle}". Collaboration is active again!`
        });
      }
    } catch (notifErr) {
      console.error("Resume Deal Notification Error:", notifErr.message);
    }

    res.json({ message: 'Deal resumed successfully.', deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cancelDeal = async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const deal = await Deal.findById(id).session(session);
    if (!deal) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Deal not found' });
    }

    const cancellableStatuses = ['pending_payment', 'in_progress', 'paused'];
    if (!cancellableStatuses.includes(deal.status)) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ 
        message: `Cannot cancel deal in '${deal.status}' status. Only pending_payment, in_progress, or paused deals can be cancelled.` 
      });
    }

    // Resolve brand & creator IDs
    let creatorUserId, brandUserId;
    if (deal.brandId) {
      const brand = await BrandProfile.findById(deal.brandId).session(session);
      brandUserId = brand?.userId;
    }
    if (deal.creatorId) {
      const creator = await CreatorProfile.findById(deal.creatorId).session(session);
      creatorUserId = creator?.userId;
    }
    if ((!creatorUserId || !brandUserId) && deal.applicationId) {
      const app = await Application.findById(deal.applicationId).populate('creatorId campaignId').session(session);
      if (app) {
        if (!creatorUserId && app.creatorId) {
          const creator = await CreatorProfile.findById(app.creatorId._id || app.creatorId).session(session);
          creatorUserId = creator?.userId;
        }
        if (!brandUserId && app.campaignId) {
          const campaign = await Campaign.findById(app.campaignId._id || app.campaignId).session(session);
          if (campaign?.brandId) {
            const brand = await BrandProfile.findById(campaign.brandId).session(session);
            brandUserId = brand?.userId;
          }
        }
      }
    }

    let refundedAmount = 0;
    const wasFunded = ['in_progress', 'paused'].includes(deal.status);

    if (wasFunded && brandUserId) {
      // Refund the brand budget + the 5% platform charge
      const platformFee = Math.round(deal.budget * 0.05);
      refundedAmount = deal.budget + platformFee;

      let brandWallet = await Wallet.findOne({ userId: brandUserId }).session(session);
      if (brandWallet) {
        brandWallet.fundsSecured = Math.max(0, (brandWallet.fundsSecured || 0) - deal.budget);
        brandWallet.balance = (brandWallet.balance || 0) + refundedAmount;
        await brandWallet.save({ session });

        const refundTx = new Transaction({
          userId: brandUserId,
          amount: refundedAmount,
          type: 'funds_secured_refund',
          status: 'completed',
          description: `Escrow refund for cancelled Deal #${deal._id}`,
          relatedDealId: deal._id
        });
        await refundTx.save({ session });
      }

      if (creatorUserId) {
        let creatorWallet = await Wallet.findOne({ userId: creatorUserId }).session(session);
        if (creatorWallet) {
          creatorWallet.fundsSecured = Math.max(0, (creatorWallet.fundsSecured || 0) - deal.budget);
          await creatorWallet.save({ session });
        }
      }
    }

    // Reactivate associated campaign if applicable
    if (deal.applicationId) {
      const app = await Application.findById(deal.applicationId).session(session);
      if (app?.campaignId) {
        await Campaign.findByIdAndUpdate(app.campaignId, { status: 'active' }).session(session);
      }
    }

    deal.status = 'cancelled';
    deal.paymentDetails.status = wasFunded ? 'refunded' : 'pending';
    deal.cancellationDetails = {
      cancelledBy: req.user.role,
      reason: reason || 'Cancelled by ' + req.user.role,
      refundedAmount,
      cancelledAt: new Date()
    };
    await deal.save({ session });

    await session.commitTransaction();
    session.endSession();

    // Send notifications
    try {
      const dealTitle = await getDealTitle(deal);
      const actorLabel = req.user.role === 'brand' ? 'Brand' : 'Creator';
      if (brandUserId) {
        await Notification.create({
          userId: brandUserId,
          message: wasFunded
            ? `Deal "${dealTitle}" was cancelled. 🪙${refundedAmount.toLocaleString()} has been refunded to your wallet balance.`
            : `Deal "${dealTitle}" was cancelled before funding.`
        });
      }
      if (creatorUserId) {
        await Notification.create({
          userId: creatorUserId,
          message: `Deal "${dealTitle}" was cancelled by ${actorLabel}. Reason: ${reason || 'Deal terminated'}`
        });
      }
    } catch (notifErr) {
      console.error("Cancel Deal Notification Error:", notifErr.message);
    }

    res.json({ message: 'Deal cancelled successfully.', deal, refundedAmount });
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    console.error("Cancel Deal Error:", error);
    res.status(500).json({ message: error.message });
  }
};

const editDealDetails = async (req, res) => {
  const { id } = req.params;
  const { brandAssetsUrl, dealNotes, deadline, contentUrl } = req.body;

  if (req.user.role !== 'brand' && req.user.role !== 'admin' && req.user.role !== 'superadmin') {
    return res.status(403).json({ message: 'Only brands are authorized to edit deal parameters.' });
  }

  try {
    const deal = await Deal.findById(id);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });

    if (deal.status === 'completed' || deal.status === 'cancelled') {
      return res.status(400).json({ message: `Cannot edit deal in '${deal.status}' status.` });
    }

    if (brandAssetsUrl !== undefined) deal.brandAssetsUrl = brandAssetsUrl;
    if (dealNotes !== undefined) deal.dealNotes = dealNotes;
    if (deadline !== undefined) deal.deadline = deadline ? new Date(deadline) : null;
    if (contentUrl !== undefined && req.user.role === 'creator') deal.contentUrl = contentUrl;

    await deal.save();

    // Populate updated deal to return consistent populated object to frontend
    const updatedDeal = await Deal.findById(deal._id)
      .populate({
        path: 'applicationId',
        select: 'campaignId creatorId status message',
        populate: [
          { path: 'campaignId', select: 'title budget requirements requirementsLink niche brandId', populate: { path: 'brandId', select: 'businessName logo userId industry location' } },
          { path: 'creatorId', select: 'name profilePicture userId', populate: { path: 'userId', select: 'name email profilePicture' } }
        ]
      })
      .populate({
        path: 'creatorId',
        select: 'name profilePicture userId niche',
        populate: { path: 'userId', select: 'name email profilePicture' }
      })
      .populate({
        path: 'brandId',
        select: 'businessName logo userId industry location',
        populate: { path: 'userId', select: 'name email profilePicture' }
      })
      .lean();

    // Notify other party
    try {
      const [dealTitle, creatorUserId, brandUserId] = await Promise.all([
        getDealTitle(deal),
        getCreatorUserId(deal.creatorId, deal),
        getBrandUserId(deal.brandId, deal)
      ]);
      const recipientId = req.user.id.toString() === creatorUserId?.toString() ? brandUserId : creatorUserId;
      if (recipientId) {
        await Notification.create({
          userId: recipientId,
          message: `Deal instructions and parameters updated for "${dealTitle}".`
        });
      }
    } catch (notifErr) {
      console.error("Edit Deal Notification Error:", notifErr.message);
    }

    res.json({ message: 'Deal details updated successfully.', deal: updatedDeal || deal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createDeal,
  createPackageCheckout,
  getUserDeals,
  fundDeal,
  submitContent,
  reviewContent,
  updateDealStatus,
  submitDeliverables,
  fileDispute,
  pauseDeal,
  resumeDeal,
  cancelDeal,
  editDealDetails,
  confirmShippingAddress,
  dispatchProduct,
  confirmProductReceived,
  dispatchReturn,
  confirmReturnReceived,
  submitCleanMaster,
  checkAutoReleaseDeals
};
