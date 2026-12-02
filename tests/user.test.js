const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config();
const app = require('../app');

beforeAll(() => mongoose.connect(process.env.MONGO_URI));
afterAll(() => mongoose.connection.close());

// test('GET /api/users returns 200', async () => {
//   const res = await request(app).get('/api/users');
//   expect(res.statusCode).toBe(200);
//   expect(Array.isArray(res.body)).toBe(true);
// });

test('GET /api/users without login returns 401', async () => {
  const res = await request(app).get('/api/users');
  expect(res.statusCode).toBe(401);
});