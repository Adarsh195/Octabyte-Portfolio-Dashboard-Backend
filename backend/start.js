#!/usr/bin/env node

/**
 * Portfolio Backend API Startup Script
 * This script starts the backend server with proper environment setup
 */

const path = require('path');
const fs = require('fs');

// Check if .env file exists, if not create from example
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('📋 Creating .env file from env.example...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ .env file created successfully');
  console.log('⚠️  Please update the .env file with your configuration');
}

// Ensure logs directory exists
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  console.log('📁 Creating logs directory...');
  fs.mkdirSync(logsDir, { recursive: true });
  console.log('✅ Logs directory created');
}

// Start the server
console.log('🚀 Starting Portfolio Backend API...');
require('./src/server');
