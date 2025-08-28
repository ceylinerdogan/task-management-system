import { Router } from 'express';
import authRoutes from './auth';
import taskRoutes from './tasks';

const router = Router();

router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

export default router;
