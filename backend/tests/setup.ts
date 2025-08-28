import { PrismaClient, TaskStatus } from '@prisma/client';
import dotenv from 'dotenv';

// Load test environment variables
dotenv.config();

// Set test environment variables if not already set
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'test';
}
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'test-jwt-secret-key-for-testing';
}
if (!process.env.JWT_EXPIRES_IN) {
  process.env.JWT_EXPIRES_IN = '1h';
}

// Use the same Prisma client as the app for testing
import prisma from '../src/config/database';
export const testPrisma = prisma;

// Setup and teardown hooks
beforeAll(async () => {
  // Clean database before tests
  await testPrisma.$connect();
  await clearDatabase();
});

afterAll(async () => {
  await testPrisma.$disconnect();
});

beforeEach(async () => {
  // Clear database before each test
  await clearDatabase();
});

// Helper function to clear all tables
export async function clearDatabase() {
  await testPrisma.task.deleteMany();
  await testPrisma.user.deleteMany();
}

// Helper function to create test user
export async function createTestUser(userData = {}) {
  const randomId = Math.random().toString(36).substring(7);
  const defaultData = {
    username: `testuser_${randomId}`,
    password: '$2a$10$test.hashedpassword' // Pre-hashed password for 'password123'
  };
  
  return await testPrisma.user.create({
    data: { ...defaultData, ...userData }
  });
}

// Helper function to create test task
export async function createTestTask(userId: string, taskData: any = {}) {
  const defaultData = {
    title: 'Test Task',
    description: 'Test Description',
    status: TaskStatus.PENDING
  };
  
  return await testPrisma.task.create({
    data: {
      ...defaultData,
      ...taskData,
      userId
    }
  });
}
