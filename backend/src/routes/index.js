const express = require('express');
const router = express.Router();
const stockRoutes = require('./stockRoutes');

// API version prefix
const API_VERSION = '/api/v1';

// Health check for the entire API (root level)
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Mount route modules
router.use(`${API_VERSION}/stocks`, stockRoutes);

// Health check for API v1
router.get(`${API_VERSION}/health`, (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio API v1 is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    endpoints: {
      stocks: `${API_VERSION}/stocks`,
      health: `${API_VERSION}/health`
    }
  });
});

// 404 handler for API routes
router.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    path: req.originalUrl
  });
});

module.exports = router;
