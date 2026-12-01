const request = require('supertest');
const { app } = require('../server');
const User = require('../models/User');

const makeWords = (n) => Array.from({ length: n }, (_, i) => `word${i + 1}`).join(' ');

describe('Word Count Limits & Role Authorization', () => {
  it('enforces 100-word limit on campaign description and blocks creators from creating campaigns', async () => {
    const brandReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'brand2@test.com',
        password: 'password123',
        role: 'brand',
        businessName: 'Brand Two'
      });
    const brandToken = brandReg.body.token;

    // Mark test brand as verified so campaign creation middleware allows it
    await User.findByIdAndUpdate(brandReg.body.user.id, {
      isVerified: true,
      kycStatus: 'APPROVED'
    });

    const creatorReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'creator2@test.com',
        password: 'password123',
        role: 'creator',
        name: 'Creator Two'
      });
    const creatorToken = creatorReg.body.token;

    // Creator cannot create campaign
    const forbiddenRes = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${creatorToken}`)
      .send({
        title: 'Unauthorized Campaign',
        description: makeWords(20),
        niche: 'Tech',
        budget: 5000
      });
    expect(forbiddenRes.status).toBe(403);

    // 101 words rejected
    const overLimitRes = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${brandToken}`)
      .send({
        title: 'Over Limit Campaign',
        description: makeWords(101),
        niche: 'Tech',
        budget: 5000
      });
    expect(overLimitRes.status).toBe(400);

    // 100 words + Preferred Location suffix accepted
    const validRes = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${brandToken}`)
      .send({
        title: 'Valid Campaign',
        description: `${makeWords(100)}\n\nPreferred Location: Mumbai`,
        niche: 'Tech',
        budget: 5000,
        requirements: ['1 Reel']
      });
    expect(validRes.status).toBe(201);
    expect(validRes.body.title).toBe('Valid Campaign');
  });

  it('enforces 250-word limit on Brand Narrative and Creator Biography', async () => {
    const brandReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'brand3@test.com',
        password: 'password123',
        role: 'brand',
        businessName: 'Brand Three'
      });

    const brandOver = await request(app)
      .post('/api/brands/profile')
      .set('Authorization', `Bearer ${brandReg.body.token}`)
      .send({ businessName: 'Brand Three', description: makeWords(251) });
    expect(brandOver.status).toBe(400);

    const brandOk = await request(app)
      .post('/api/brands/profile')
      .set('Authorization', `Bearer ${brandReg.body.token}`)
      .send({ businessName: 'Brand Three', description: makeWords(250) });
    expect(brandOk.status).toBe(200);

    const creatorReg = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'creator3@test.com',
        password: 'password123',
        role: 'creator',
        name: 'Creator Three'
      });

    const creatorOver = await request(app)
      .post('/api/creators/profile')
      .set('Authorization', `Bearer ${creatorReg.body.token}`)
      .send({ name: 'Creator Three', bio: makeWords(251) });
    expect(creatorOver.status).toBe(400);

    const creatorOk = await request(app)
      .post('/api/creators/profile')
      .set('Authorization', `Bearer ${creatorReg.body.token}`)
      .send({ name: 'Creator Three', bio: makeWords(250) });
    expect(creatorOk.status).toBe(200);
  });
});
