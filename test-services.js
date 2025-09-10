#!/usr/bin/env node

/**
 * Test script to verify Node.js backend with yahoo-finance2 integration
 */

const fetch = require('node-fetch');

const NODE_SERVICE_URL = 'http://localhost:3001';

async function testNodeService() {
  console.log('🟢 Testing Node.js Backend with yahoo-finance2...');
  
  try {
    // Test health endpoint
    const healthResponse = await fetch(`${NODE_SERVICE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Backend health check:', healthData.success ? 'PASSED' : 'FAILED');
    
    if (healthData.success) {
      console.log('   Service info:', {
        status: 'OK',
        message: healthData.message,
        version: healthData.version,
        timestamp: healthData.timestamp
      });
    }
    
    // Test single stock data endpoint
    console.log('\n📈 Testing single stock data...');
    const stockResponse = await fetch(`${NODE_SERVICE_URL}/api/v1/stocks/AAPL`);
    const stockData = await stockResponse.json();
    console.log('✅ Single stock data:', stockData.success ? 'PASSED' : 'FAILED');
    
    if (stockData.success) {
      console.log('   Sample data:', {
        symbol: stockData.data.symbol,
        price: stockData.data.currentPrice,
        change: stockData.data.changePercent + '%',
        marketCap: stockData.data.marketCap,
        peRatio: stockData.data.peRatio
      });
    }
    
    // Test multiple stocks endpoint
    console.log('\n📊 Testing multiple stocks data...');
    const multipleResponse = await fetch(`${NODE_SERVICE_URL}/api/v1/stocks/multiple`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbols: ['AAPL', 'MSFT', 'GOOGL'] })
    });
    const multipleData = await multipleResponse.json();
    console.log('✅ Multiple stocks data:', multipleData.success ? 'PASSED' : 'FAILED');
    
    if (multipleData.success) {
      const successful = multipleData.data.filter(s => s.success);
      console.log(`   Successfully fetched: ${successful.length}/${multipleData.data.length} stocks`);
      successful.forEach(stock => {
        console.log(`   - ${stock.symbol}: $${stock.data.currentPrice} (${stock.data.changePercent}%)`);
      });
    }
    
    // Test sector data endpoint
    console.log('\n🏭 Testing sector data...');
    const sectorResponse = await fetch(`${NODE_SERVICE_URL}/api/v1/stocks/sector/technology`);
    const sectorData = await sectorResponse.json();
    console.log('✅ Sector data:', sectorData.success ? 'PASSED' : 'FAILED');
    
    if (sectorData.success) {
      console.log('   Sector info:', {
        sector: sectorData.data.sector,
        totalStocks: sectorData.data.totalStocks,
        averagePe: sectorData.data.averagePe,
        topGainer: sectorData.data.topGainers[0]?.symbol || 'N/A'
      });
    }
    
    return true;
  } catch (error) {
    console.log('❌ Backend test failed:', error.message);
    return false;
  }
}

async function runTests() {
  console.log('🧪 Starting backend API tests...\n');
  
  const nodeOk = await testNodeService();
  
  console.log('\n📊 Test Results:');
  console.log(`Node.js Backend: ${nodeOk ? '✅ WORKING' : '❌ FAILED'}`);
  
  if (nodeOk) {
    console.log('\n🎉 Backend API is working correctly!');
    console.log('🚀 Ready to serve financial data using yahoo-finance2');
    process.exit(0);
  } else {
    console.log('\n⚠️  Backend API is not working. Please check the logs.');
    process.exit(1);
  }
}

// Run tests
runTests().catch(error => {
  console.error('Test runner error:', error);
  process.exit(1);
});
