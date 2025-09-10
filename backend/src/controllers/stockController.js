const financeService = require('../services/financeService');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');

const getStockData = async (req, res) => {
  try {
    const { symbol } = req.params;
    
    if (!symbol) {
      return errorResponse(res, 400, 'Stock symbol is required');
    }

    const stockData = await financeService.getStockData(symbol.toUpperCase());
    
    logger.info(`Stock data retrieved for ${symbol}`);
    return successResponse(res, 200, 'Stock data retrieved successfully', stockData);

  } catch (error) {
    logger.error('Error in getStockData controller:', { error: error.message });
    return errorResponse(res, 500, 'Failed to fetch stock data', error.message);
  }
};

const getMultipleStockData = async (req, res) => {
  try {
    const { symbols } = req.body;
    
    if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
      return errorResponse(res, 400, 'Array of stock symbols is required');
    }

    if (symbols.length > 10) {
      return errorResponse(res, 400, 'Maximum 10 symbols allowed per request');
    }

    const stockData = await financeService.getMultipleStockData(symbols);
    
    logger.info(`Multiple stock data retrieved for ${symbols.length} symbols`);
    return successResponse(res, 200, 'Stock data retrieved successfully', stockData);

  } catch (error) {
    logger.error('Error in getMultipleStockData controller:', { error: error.message });
    return errorResponse(res, 500, 'Failed to fetch stock data', error.message);
  }
};

const getSectorData = async (req, res) => {
  try {
    const { sector } = req.params;
    
    if (!sector) {
      return errorResponse(res, 400, 'Sector is required');
    }

    const sectorData = await financeService.getSectorData(sector);
    
    logger.info(`Sector data retrieved for ${sector}`);
    return successResponse(res, 200, 'Sector data retrieved successfully', sectorData);

  } catch (error) {
    logger.error('Error in getSectorData controller:', { error: error.message });
    return errorResponse(res, 500, 'Failed to fetch sector data', error.message);
  }
};

const getPortfolioAnalysis = async (req, res) => {
  try {
    const { portfolio } = req.body;
    
    if (!portfolio || !Array.isArray(portfolio) || portfolio.length === 0) {
      return errorResponse(res, 400, 'Portfolio array is required');
    }

    // Validate portfolio data structure
    const requiredFields = ['symbol', 'purchasePrice', 'quantity'];
    for (const holding of portfolio) {
      for (const field of requiredFields) {
        if (!(field in holding)) {
          return errorResponse(res, 400, `Missing required field: ${field} in portfolio holding`);
        }
      }
    }

    const portfolioData = await financeService.getPortfolioAnalysis(portfolio);
    
    logger.info(`Portfolio analysis completed for ${portfolio.length} holdings`);
    return successResponse(res, 200, 'Portfolio analysis completed successfully', portfolioData);

  } catch (error) {
    logger.error('Error in getPortfolioAnalysis controller:', { error: error.message });
    return errorResponse(res, 500, 'Failed to analyze portfolio', error.message);
  }
};

const getHealthCheck = async (req, res) => {
  try {
    const healthData = {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      version: process.env.npm_package_version || '1.0.0'
    };

    logger.info('Health check requested');
    return successResponse(res, 200, 'Service is healthy', healthData);

  } catch (error) {
    logger.error('Error in health check:', { error: error.message });
    return errorResponse(res, 500, 'Health check failed', error.message);
  }
};

module.exports = {
  getStockData,
  getMultipleStockData,
  getSectorData,
  getPortfolioAnalysis,
  getHealthCheck
};
