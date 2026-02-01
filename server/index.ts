import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { createClient } from './lib/supabase/server.js';
import { errorHandler } from './middleware/errorHandler.js';

// Import route handlers
import merchantsRouter from './routes/merchants.js';
import campaignsRouter from './routes/campaigns.js';
import treasuresRouter from './routes/treasures.js';
import couponsRouter from './routes/coupons.js';
import brandsRouter from './routes/brands.js';
import locationsRouter from './routes/locations.js';
import dashboardRouter from './routes/dashboard.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0'
  });
});

// API Routes
app.use('/api/merchants', merchantsRouter);
app.use('/api/campaigns', campaignsRouter);
app.use('/api/treasures', treasuresRouter);
app.use('/api/coupons', couponsRouter);
app.use('/api/brands', brandsRouter);
app.use('/api/locations', locationsRouter);
app.use('/api/dashboard', dashboardRouter);

// 404 handler - must be after all other routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Cannot ${req.method} ${req.originalUrl}`,
    },
  });
});

// Error handling middleware - must be the last middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Export the Express app to be used by server.ts
export default app;
