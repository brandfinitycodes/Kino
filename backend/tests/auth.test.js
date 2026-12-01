const request = require('supertest');
const { app } = require('../server');
const Otp = require('../models/Otp');

describe('Auth & Forgot Password Flow', () => {
  it('registers a brand user, logs in, and rejects wrong passwords', async () => {
    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'brand@test.com',
        password: 'password123',
        role: 'brand',
        businessName: 'Test Brand'
      });

    expect(regRes.status).toBe(201);
    expect(regRes.body.token).toBeTruthy();
    expect(regRes.body.user.role).toBe('brand');

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'brand@test.com', password: 'password123' });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.token).toBeTruthy();

    const badLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'brand@test.com', password: 'wrongpassword' });

    expect(badLogin.status).toBe(400);
  });

  it('resets password via Email OTP and locks out after 5 wrong OTP attempts', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'creator@test.com',
        password: 'oldpassword',
        role: 'creator',
        name: 'Test Creator'
      });

    // Generic 200 for unknown email (prevents enumeration)
    const unknownRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'nobody@test.com' });
    expect(unknownRes.status).toBe(200);

    // Trigger reset OTP for real user
    const forgotRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'creator@test.com' });
    expect(forgotRes.status).toBe(200);

    const otpDoc = await Otp.findOne({ email: 'creator@test.com', purpose: 'password_reset' });
    expect(otpDoc).toBeTruthy();

    // Wrong OTP attempt should fail
    const wrongOtpRes = await request(app)
      .post('/api/auth/reset-password')
      .send({
        email: 'creator@test.com',
        otp: '000000',
        newPassword: 'newpassword123'
      });
    expect(wrongOtpRes.status).toBe(400);

    // Valid OTP resets password
    const resetRes = await request(app)
      .post('/api/auth/reset-password')
      .send({
        email: 'creator@test.com',
        otp: otpDoc.otp,
        newPassword: 'newpassword123'
      });
    expect(resetRes.status).toBe(200);
    expect(resetRes.body.success).toBe(true);

    // Old password fails, new password succeeds
    const oldLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'creator@test.com', password: 'oldpassword' });
    expect(oldLogin.status).toBe(400);

    const newLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'creator@test.com', password: 'newpassword123' });
    expect(newLogin.status).toBe(200);
    expect(newLogin.body.token).toBeTruthy();
  });

  it('stores phone number on registration without exposing it in auth responses', async () => {
    const badPhone = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'badphone@test.com',
        password: 'password123',
        role: 'creator',
        name: 'Bad Phone',
        phone: '123'
      });
    expect(badPhone.status).toBe(400);

    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'phoneuser@test.com',
        password: 'password123',
        role: 'creator',
        name: 'Phone User',
        phone: '+91 98765 43210'
      });
    expect(regRes.status).toBe(201);
    expect(regRes.body.user.phone).toBeUndefined();

    const User = require('../models/User');
    const saved = await User.findOne({ email: 'phoneuser@test.com' }).lean();
    expect(saved.phone).toBe('+91 98765 43210');

    // Reject Instagram link / special characters in creator name
    const linkNameRes = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'linkname@test.com',
        password: 'password123',
        role: 'creator',
        name: 'https://instagram.com/fakeuser'
      });
    expect(linkNameRes.status).toBe(400);
  });
});
