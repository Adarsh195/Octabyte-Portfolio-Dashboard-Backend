const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');
const { validateParams, validateRequest, schemas } = require('../middleware/validation');

// Get single stock data
router.get('/:symbol', 
  validateParams(schemas.stockSymbol),
  stockController.getStockData
);

// Get multiple stock data
router.post('/multiple', 
  validateRequest(schemas.multipleStocks),
  stockController.getMultipleStockData
);

// Get sector data
router.get('/sector/:sector', 
  stockController.getSectorData
);

// Portfolio analysis
router.post('/portfolio/analyze', 
  stockController.getPortfolioAnalysis
);

module.exports = router;
