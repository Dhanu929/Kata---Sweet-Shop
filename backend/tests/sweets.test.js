// backend/tests/sweets.test.js
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app"); // adjust path if needed

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/sweetshop_test");
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

test("Register and login returns token", async () => {
  await request(app).post("/api/auth/register").send({
    name: "tdduser",
    email: "tdd@example.com",
    password: "123456"
  });

  const login = await request(app).post("/api/auth/login").send({
    email: "tdd@example.com",
    password: "123456"
  });

  expect(login.statusCode).toBe(200);
  expect(login.body.token).toBeDefined();
});
