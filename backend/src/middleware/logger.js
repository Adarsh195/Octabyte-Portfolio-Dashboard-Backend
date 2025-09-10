const fs = require('fs');
const path = require('path');
const config = require('../config');

// Ensure logs directory exists
const logsDir = path.dirname(config.logging.file);
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent') || '';

  const logMessage = `${timestamp} - ${method} ${url} - IP: ${ip} - User-Agent: ${userAgent}\n`;

  // Write to log file
  fs.appendFile(config.logging.file, logMessage, (err) => {
    if (err) {
      console.error('Error writing to log file:', err);
    }
  });

  // Console log in development
  if (config.nodeEnv === 'development') {
    console.log(logMessage.trim());
  }

  next();
};

module.exports = logger;
