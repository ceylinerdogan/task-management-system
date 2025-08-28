import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from '../../src/routes';

// Create test app without starting the server
export function createTestApp() {
  const app = express();

  // Middleware
  app.use(helmet());
  app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
  }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use('/api', routes);

  // Global error handler
  app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Global error handler:', error);
    
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Resource already exists' });
    }
    
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Resource not found' });
    }
    
    res.status(500).json({ 
      error: 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { details: error.message })
    });
  });

  // 404 handler
  app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  return app;
}
