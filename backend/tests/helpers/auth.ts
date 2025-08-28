import jwt from 'jsonwebtoken';
import { createTestUser } from '../setup';

// Helper to generate JWT token for testing
export function generateTestToken(userId: string, username: string) {
  return jwt.sign(
    { userId, username },
    process.env.JWT_SECRET || 'test-secret',
    { expiresIn: '1h' }
  );
}

// Helper to create authenticated user and token
export async function createAuthenticatedUser(userData = {}) {
  const randomId = Math.random().toString(36).substring(7);
  const defaultUserData = {
    username: `authuser_${randomId}`,
    ...userData
  };
  
  const user = await createTestUser(defaultUserData);
  const token = generateTestToken(user.id, user.username);
  
  return {
    user,
    token,
    authHeader: `Bearer ${token}`
  };
}
