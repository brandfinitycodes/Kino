const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

// Ensure required startup env vars exist in isolated test runs
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_jwt_secret_key_for_vitest';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kino_test';
process.env.IMAGEKIT_PUBLIC_KEY = process.env.IMAGEKIT_PUBLIC_KEY || 'test_public_key';
process.env.IMAGEKIT_PRIVATE_KEY = process.env.IMAGEKIT_PRIVATE_KEY || 'test_private_key';
process.env.IMAGEKIT_URL_ENDPOINT = process.env.IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/test';

let mongoServer;

beforeAll(async () => {
  delete process.env.EMAIL_USER;
  delete process.env.EMAIL_PASS;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;

  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});
