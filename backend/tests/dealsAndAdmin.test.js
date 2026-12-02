const request = require('supertest');
const jwt = require('jsonwebtoken');
const { app } = require('../server');
const User = require('../models/User');

describe('Deals, Brand Profile Verification & Admin Users API', () => {
  it('enforces admin-only access on /api/admin/users, returns phone, and supports pagination', async () => {
    const creatorReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'creator_adm@test.com',
        password: 'password123',
        role: 'creator',
        name: 'Creator Admin Test',
        phone: '+91 98111 22333'
      });

    // Non-admin blocked
    const forbidden = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${creatorReg.body.token}`);
    expect(forbidden.status).toBe(403);

    // Create admin user & token
    const adminUser = await User.create({
      email: 'admin@test.com',
      password: 'hashed_password_placeholder',
      role: 'admin',
      isVerified: true
    });
    const adminToken = jwt.sign(
      { id: adminUser._id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    const adminRes = await request(app)
      .get('/api/admin/users?page=1&limit=10')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(adminRes.status).toBe(200);
    expect(Array.isArray(adminRes.body)).toBe(true);
    expect(adminRes.body.length).toBe(1);
    expect(adminRes.body[0].phone).toBe('+91 98111 22333');
    expect(adminRes.body[0].password).toBeUndefined();
  });

  it('populates verification status on /api/brands/:id and runs Application -> Deal lifecycle', async () => {
    // 1. Register verified brand & creator
    const brandReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'brand_deal@test.com',
        password: 'password123',
        role: 'brand',
        businessName: 'GrowFox Studio'
      });
    const brandToken = brandReg.body.token;
    const brandProfileId = brandReg.body.user.profileId;

    const creatorReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'creator_deal@test.com',
        password: 'password123',
        role: 'creator',
        name: 'Riya Kapoor'
      });
    const creatorToken = creatorReg.body.token;

    await User.findByIdAndUpdate(brandReg.body.user.id, {
      isVerified: true,
      kycStatus: 'APPROVED'
    });
    await User.findByIdAndUpdate(creatorReg.body.user.id, {
      isVerified: true,
      kycStatus: 'APPROVED'
    });

    // 2. Public brand profile includes populated verification status without password
    const brandPubRes = await request(app).get(`/api/brands/${brandProfileId}`);
    expect(brandPubRes.status).toBe(200);
    expect(brandPubRes.body.userId.isVerified).toBe(true);
    expect(brandPubRes.body.userId.kycStatus).toBe('APPROVED');
    expect(brandPubRes.body.userId.password).toBeUndefined();

    // 3. Brand creates campaign
    const campRes = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${brandToken}`)
      .send({
        title: 'Product Launch Reel',
        description: 'Create a 30 second product unboxing reel.',
        niche: 'Tech',
        budget: 5000,
        requirements: ['1 Reel']
      });
    expect(campRes.status).toBe(201);
    const campaignId = campRes.body._id;

    // 4. Creator applies
    const appRes = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${creatorToken}`)
      .send({ campaignId, message: 'Excited to collaborate!' });
    expect(appRes.status).toBe(201);
    const applicationId = appRes.body._id;

    // 5. Brand accepts & Creator confirms
    const acceptRes = await request(app)
      .put(`/api/applications/${applicationId}/status`)
      .set('Authorization', `Bearer ${brandToken}`)
      .send({ status: 'accepted' });
    expect(acceptRes.status).toBe(200);

    const confirmRes = await request(app)
      .put(`/api/applications/${applicationId}/status`)
      .set('Authorization', `Bearer ${creatorToken}`)
      .send({ status: 'confirmed_by_creator' });
    expect(confirmRes.status).toBe(200);

    // 6. Create deal & fetch via /api/deals/user for both creator and brand
    const dealRes = await request(app)
      .post('/api/deals')
      .set('Authorization', `Bearer ${creatorToken}`)
      .send({ applicationId });
    expect([200, 201]).toContain(dealRes.status);

    const [creatorDeals, brandDeals] = await Promise.all([
      request(app).get('/api/deals/user').set('Authorization', `Bearer ${creatorToken}`),
      request(app).get('/api/deals/user').set('Authorization', `Bearer ${brandToken}`)
    ]);

    expect(creatorDeals.status).toBe(200);
    expect(brandDeals.status).toBe(200);
    expect(creatorDeals.body.length).toBe(1);
    expect(brandDeals.body.length).toBe(1);
    expect(creatorDeals.body[0].applicationId.campaignId.title).toBe('Product Launch Reel');
  });
});
