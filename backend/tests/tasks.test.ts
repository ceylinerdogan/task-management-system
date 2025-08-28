import request from 'supertest';
import { TaskStatus } from '@prisma/client';
import { createTestApp } from './helpers/app';
import { testPrisma, createTestUser, createTestTask } from './setup';
import { createAuthenticatedUser } from './helpers/auth';

const app = createTestApp();

describe('Task Routes', () => {
  describe('GET /api/tasks', () => {
    it('should return tasks for authenticated user', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      
      // Create some test tasks
      await createTestTask(user.id, { title: 'Task 1', status: TaskStatus.PENDING });
      await createTestTask(user.id, { title: 'Task 2', status: TaskStatus.COMPLETED });

      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', authHeader);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('tasks');
      expect(response.body.tasks).toHaveLength(2);
      expect(response.body.tasks[0]).toHaveProperty('title');
      expect(response.body.tasks[0]).toHaveProperty('status');
      expect(response.body.tasks[0]).toHaveProperty('user');
    });

    it('should filter tasks by status', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      
      await createTestTask(user.id, { title: 'Pending Task', status: TaskStatus.PENDING });
      await createTestTask(user.id, { title: 'Completed Task', status: TaskStatus.COMPLETED });

      const response = await request(app)
        .get('/api/tasks?status=PENDING')
        .set('Authorization', authHeader);

      expect(response.status).toBe(200);
      expect(response.body.tasks).toHaveLength(1);
      expect(response.body.tasks[0].status).toBe('PENDING');
    });

    it('should sort tasks by creation date descending by default', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      
      const task1 = await createTestTask(user.id, { title: 'First Task' });
      // Small delay to ensure different timestamps
      await new Promise(resolve => setTimeout(resolve, 10));
      const task2 = await createTestTask(user.id, { title: 'Second Task' });

      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', authHeader);

      expect(response.status).toBe(200);
      expect(response.body.tasks).toHaveLength(2);
      expect(response.body.tasks[0].title).toBe('Second Task'); // More recent first
    });

    it('should sort tasks by title ascending when specified', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      
      await createTestTask(user.id, { title: 'B Task' });
      await createTestTask(user.id, { title: 'A Task' });

      const response = await request(app)
        .get('/api/tasks?sortBy=title&order=asc')
        .set('Authorization', authHeader);

      expect(response.status).toBe(200);
      expect(response.body.tasks[0].title).toBe('A Task');
      expect(response.body.tasks[1].title).toBe('B Task');
    });

    it('should return 401 without authentication', async () => {
      const response = await request(app)
        .get('/api/tasks');

      expect(response.status).toBe(401);
    });

    it('should only return tasks belonging to authenticated user', async () => {
      const { user: user1, authHeader: authHeader1 } = await createAuthenticatedUser({ username: 'user1' });
      const { user: user2 } = await createAuthenticatedUser({ username: 'user2' });
      
      await createTestTask(user1.id, { title: 'User 1 Task' });
      await createTestTask(user2.id, { title: 'User 2 Task' });

      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', authHeader1);

      expect(response.status).toBe(200);
      expect(response.body.tasks).toHaveLength(1);
      expect(response.body.tasks[0].title).toBe('User 1 Task');
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task successfully', async () => {
      const { authHeader } = await createAuthenticatedUser();
      
      const taskData = {
        title: 'New Task',
        description: 'Task description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', authHeader)
        .send(taskData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('message', 'Task created successfully');
      expect(response.body).toHaveProperty('task');
      expect(response.body.task).toHaveProperty('title', taskData.title);
      expect(response.body.task).toHaveProperty('description', taskData.description);
      expect(response.body.task).toHaveProperty('status', 'PENDING');
      expect(response.body.task).toHaveProperty('user');
    });

    it('should create task with only title (description optional)', async () => {
      const { authHeader } = await createAuthenticatedUser();
      
      const taskData = {
        title: 'Title Only Task'
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', authHeader)
        .send(taskData);

      expect(response.status).toBe(201);
      expect(response.body.task.title).toBe(taskData.title);
      expect(response.body.task.description).toBeNull();
    });

    it('should return 400 for missing title', async () => {
      const { authHeader } = await createAuthenticatedUser();
      
      const taskData = {
        description: 'Task without title'
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', authHeader)
        .send(taskData);

      expect(response.status).toBe(400);
    });

    it('should return 401 without authentication', async () => {
      const taskData = {
        title: 'Unauthenticated Task'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData);

      expect(response.status).toBe(401);
    });

    it('should set default status to PENDING', async () => {
      const { authHeader } = await createAuthenticatedUser();
      
      const taskData = {
        title: 'Default Status Task'
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', authHeader)
        .send(taskData);

      expect(response.status).toBe(201);
      expect(response.body.task.status).toBe('PENDING');
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update task successfully', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      const task = await createTestTask(user.id);

      const updateData = {
        title: 'Updated Title',
        description: 'Updated description',
        status: 'COMPLETED'
      };

      const response = await request(app)
        .put(`/api/tasks/${task.id}`)
        .set('Authorization', authHeader)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Task updated successfully');
      expect(response.body.task.title).toBe(updateData.title);
      expect(response.body.task.description).toBe(updateData.description);
      expect(response.body.task.status).toBe(updateData.status);
    });

    it('should update only provided fields', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      const task = await createTestTask(user.id, { 
        title: 'Original Title', 
        description: 'Original Description' 
      });

      const updateData = {
        title: 'Updated Title Only'
      };

      const response = await request(app)
        .put(`/api/tasks/${task.id}`)
        .set('Authorization', authHeader)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.task.title).toBe(updateData.title);
      expect(response.body.task.description).toBe('Original Description');
    });

    it('should return 404 for non-existent task', async () => {
      const { authHeader } = await createAuthenticatedUser();

      const response = await request(app)
        .put('/api/tasks/non-existent-id')
        .set('Authorization', authHeader)
        .send({ title: 'Updated' });

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Task not found');
    });

    it('should return 404 when trying to update another user\'s task', async () => {
      const { user: user1 } = await createAuthenticatedUser({ username: 'user1' });
      const { authHeader: authHeader2 } = await createAuthenticatedUser({ username: 'user2' });
      
      const task = await createTestTask(user1.id);

      const response = await request(app)
        .put(`/api/tasks/${task.id}`)
        .set('Authorization', authHeader2)
        .send({ title: 'Hacked' });

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Task not found');
    });

    it('should return 401 without authentication', async () => {
      const { user } = await createAuthenticatedUser();
      const task = await createTestTask(user.id);

      const response = await request(app)
        .put(`/api/tasks/${task.id}`)
        .send({ title: 'Updated' });

      expect(response.status).toBe(401);
    });

    it('should validate status values', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      const task = await createTestTask(user.id);

      const response = await request(app)
        .put(`/api/tasks/${task.id}`)
        .set('Authorization', authHeader)
        .send({ status: 'INVALID_STATUS' });

      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete task successfully', async () => {
      const { user, authHeader } = await createAuthenticatedUser();
      const task = await createTestTask(user.id);

      const response = await request(app)
        .delete(`/api/tasks/${task.id}`)
        .set('Authorization', authHeader);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Task deleted successfully');

      // Verify task is deleted
      const deletedTask = await testPrisma.task.findUnique({
        where: { id: task.id }
      });
      expect(deletedTask).toBeNull();
    });

    it('should return 404 for non-existent task', async () => {
      const { authHeader } = await createAuthenticatedUser();

      const response = await request(app)
        .delete('/api/tasks/non-existent-id')
        .set('Authorization', authHeader);

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Task not found');
    });

    it('should return 404 when trying to delete another user\'s task', async () => {
      const { user: user1 } = await createAuthenticatedUser({ username: 'user1' });
      const { authHeader: authHeader2 } = await createAuthenticatedUser({ username: 'user2' });
      
      const task = await createTestTask(user1.id);

      const response = await request(app)
        .delete(`/api/tasks/${task.id}`)
        .set('Authorization', authHeader2);

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Task not found');

      // Verify task still exists
      const existingTask = await testPrisma.task.findUnique({
        where: { id: task.id }
      });
      expect(existingTask).toBeTruthy();
    });

    it('should return 401 without authentication', async () => {
      const { user } = await createAuthenticatedUser();
      const task = await createTestTask(user.id);

      const response = await request(app)
        .delete(`/api/tasks/${task.id}`);

      expect(response.status).toBe(401);
    });
  });

  describe('Task CRUD Integration', () => {
    it('should support full CRUD lifecycle', async () => {
      const { authHeader } = await createAuthenticatedUser();

      // Create
      const createResponse = await request(app)
        .post('/api/tasks')
        .set('Authorization', authHeader)
        .send({ title: 'CRUD Test Task', description: 'Test description' });

      expect(createResponse.status).toBe(201);
      const taskId = createResponse.body.task.id;

      // Read (via list)
      const readResponse = await request(app)
        .get('/api/tasks')
        .set('Authorization', authHeader);

      expect(readResponse.status).toBe(200);
      expect(readResponse.body.tasks.some((t: any) => t.id === taskId)).toBe(true);

      // Update
      const updateResponse = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', authHeader)
        .send({ title: 'Updated CRUD Task', status: 'COMPLETED' });

      expect(updateResponse.status).toBe(200);
      expect(updateResponse.body.task.title).toBe('Updated CRUD Task');
      expect(updateResponse.body.task.status).toBe('COMPLETED');

      // Delete
      const deleteResponse = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', authHeader);

      expect(deleteResponse.status).toBe(200);

      // Verify deletion
      const finalReadResponse = await request(app)
        .get('/api/tasks')
        .set('Authorization', authHeader);

      expect(finalReadResponse.body.tasks.some((t: any) => t.id === taskId)).toBe(false);
    });
  });
});
