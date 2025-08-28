import request from 'supertest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createTestApp } from './helpers/app';
import { testPrisma, createTestUser } from './setup';

const app = createTestApp();

describe('Auth Routes', () => {
  describe('POST /api/auth/register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        username: 'newuser',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);

     
    
      expect(response.body).toHaveProperty('message', 'User registered successfully');
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('id');
      expect(response.body.user).toHaveProperty('username', userData.username);
      expect(response.body.user).toHaveProperty('createdAt');
      expect(response.body.user).not.toHaveProperty('password');

      // Verify token is valid
      const decodedToken = jwt.verify(response.body.token, process.env.JWT_SECRET || 'test-secret') as any;
      expect(decodedToken).toHaveProperty('userId', response.body.user.id);
    });

    it('should hash the password correctly', async () => {
      const userData = {
        username: 'testuser2',
        password: 'password123'
      };

      await request(app)
        .post('/api/auth/register')
        .send(userData);

      const user = await testPrisma.user.findUnique({
        where: { username: userData.username }
      });

      expect(user).toBeTruthy();
      expect(user!.password).not.toBe(userData.password);
      
      // Verify password can be compared
      const isValidPassword = await bcrypt.compare(userData.password, user!.password);
      expect(isValidPassword).toBe(true);
    });

    it('should return 400 for invalid input', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: '',
          password: 'short'
        });

      expect(response.status).toBe(400);
    });

    it('should return 400 for missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser'
          // Missing password
        });

      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // Create a test user with known password
      const hashedPassword = await bcrypt.hash('password123', 12);
      await createTestUser({
        username: 'loginuser',
        password: hashedPassword
      });
    });

    it('should login successfully with correct credentials', async () => {
      const loginData = {
        username: 'loginuser',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Login successful');
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('username', loginData.username);
      expect(response.body.user).not.toHaveProperty('password');

      // Verify token is valid
      const decodedToken = jwt.verify(response.body.token, process.env.JWT_SECRET || 'test-secret') as any;
      expect(decodedToken).toHaveProperty('userId', response.body.user.id);
    });

    it('should return 401 for non-existent user', async () => {
      const loginData = {
        username: 'nonexistentuser',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error', 'Invalid username or password');
    });

    it('should return 401 for incorrect password', async () => {
      const loginData = {
        username: 'loginuser',
        password: 'wrongpassword'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error', 'Invalid username or password');
    });

    it('should return 400 for missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          username: 'loginuser'
          // Missing password
        });

      expect(response.status).toBe(400);
    });

    it('should return 400 for invalid input', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          username: '',
          password: ''
        });

      expect(response.status).toBe(400);
    });
  });

  describe('Auth Flow Integration', () => {
    it('should allow user to register and then login', async () => {
      const userData = {
        username: 'flowuser',
        password: 'password123'
      };

      // Register
      const registerResponse = await request(app)
        .post('/api/auth/register')
        .send(userData);

      expect(registerResponse.status).toBe(201);

      // Login with same credentials
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send(userData);

      expect(loginResponse.status).toBe(200);
      expect(loginResponse.body.user.username).toBe(userData.username);
    });
  });
});
