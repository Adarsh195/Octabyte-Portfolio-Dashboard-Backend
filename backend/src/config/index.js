require('dotenv').config();

const config = {
  // Server Configuration
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // API Configuration
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3001',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  
  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  },
  
  // Cache Configuration
  cache: {
    ttl: parseInt(process.env.CACHE_TTL) || 5 * 60 * 1000, // 5 minutes
    checkPeriod: parseInt(process.env.CACHE_CHECK_PERIOD) || 2 * 60 * 1000, // 2 minutes
  },
  
  // External APIs
  externalApis: {
    yahooFinance: process.env.YAHOO_FINANCE_BASE_URL || 'https://finance.yahoo.com',
    googleFinance: process.env.GOOGLE_FINANCE_BASE_URL || 'https://www.google.com/finance',
  },
  
  // Security
  security: {
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_key_here',
    apiKey: process.env.API_KEY || 'your_api_key_here',
  },
  
  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    file: process.env.LOG_FILE || 'logs/app.log',
  },
  
  // Database (optional - can be added later)
  // database: {
  //   url: process.env.DATABASE_URL || 'mongodb://localhost:27017/portfolio_db',
  //   redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  // },
};

module.exports = config;
