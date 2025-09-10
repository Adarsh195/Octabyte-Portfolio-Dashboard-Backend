#!/usr/bin/env node

/**
 * Indian Markets Test Script
 * Comprehensive testing of Indian stock markets (NSE & BSE)
 */

const fetch = require('node-fetch');

const API_BASE_URL = 'http://localhost:3001';

// Popular Indian stocks for testing
const NSE_STOCKS = [
  'HDFCBANK.NS', 'BAJFINANCE.NS', 'ICICIBANK.NS', 'RELIANCE.NS', 'TCS.NS',
  'INFY.NS', 'WIPRO.NS', 'HINDUNILVR.NS', 'ITC.NS', 'SBIN.NS'
];

const BSE_STOCKS = [
  'HDFCBANK.BO', 'BAJFINANCE.BO', 'ICICIBANK.BO', 'RELIANCE.BO', 'TCS.BO'
];

async function testNSEStocks() {
  console.log('🇮🇳 Testing NSE (National Stock Exchange) Stocks...\n');
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/stocks/multiple`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbols: NSE_STOCKS.slice(0, 5) })
    });
    
    const data = await response.json();
    
    if (data.success) {
      console.log('✅ NSE stocks data retrieved successfully');
      console.log('\n📊 NSE Stock Performance:');
      console.log('┌─────────────────┬─────────────────────────┬──────────┬──────────┬──────────┬──────────┐');
      console.log('│ Symbol          │ Company Name            │ Price    │ Change % │ P/E      │ Market Cap│');
      console.log('├─────────────────┼─────────────────────────┼──────────┼──────────┼──────────┼──────────┤');
      
      data.data.forEach(stock => {
        if (stock.success) {
          const s = stock.data;
          console.log(`│ ${s.symbol.padEnd(15)} │ ${s.longName.substring(0, 21).padEnd(21)} │ ₹${s.currentPrice.toString().padEnd(8)} │ ${s.changePercent.toFixed(2).padStart(7)}% │ ${s.peRatio ? s.peRatio.toFixed(1).padStart(8) : 'N/A'.padStart(8)} │ ₹${(s.marketCap/1000000000).toFixed(1).padStart(9)}B │`);
        } else {
          console.log(`│ ${stock.symbol.padEnd(15)} │ ERROR: ${stock.error.substring(0, 21).padEnd(21)} │          │          │          │          │`);
        }
      });
      
      console.log('└─────────────────┴─────────────────────────┴──────────┴──────────┴──────────┴──────────┘');
      return true;
    } else {
      console.log('❌ Failed to get NSE stocks data');
      return false;
    }
  } catch (error) {
    console.log('❌ Error testing NSE stocks:', error.message);
    return false;
  }
}

async function testBSEStocks() {
  console.log('\n🇮🇳 Testing BSE (Bombay Stock Exchange) Stocks...\n');
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/stocks/multiple`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbols: BSE_STOCKS.slice(0, 3) })
    });
    
    const data = await response.json();
    
    if (data.success) {
      console.log('✅ BSE stocks data retrieved successfully');
      console.log('\n📊 BSE Stock Performance:');
      console.log('┌─────────────────┬─────────────────────────┬──────────┬──────────┬──────────┬──────────┐');
      console.log('│ Symbol          │ Company Name            │ Price    │ Change % │ P/E      │ Market Cap│');
      console.log('├─────────────────┼─────────────────────────┼──────────┼──────────┼──────────┼──────────┤');
      
      data.data.forEach(stock => {
        if (stock.success) {
          const s = stock.data;
          console.log(`│ ${s.symbol.padEnd(15)} │ ${s.longName.substring(0, 21).padEnd(21)} │ ₹${s.currentPrice.toString().padEnd(8)} │ ${s.changePercent.toFixed(2).padStart(7)}% │ ${s.peRatio ? s.peRatio.toFixed(1).padStart(8) : 'N/A'.padStart(8)} │ ₹${(s.marketCap/1000000000).toFixed(1).padStart(9)}B │`);
        } else {
          console.log(`│ ${stock.symbol.padEnd(15)} │ ERROR: ${stock.error.substring(0, 21).padEnd(21)} │          │          │          │          │`);
        }
      });
      
      console.log('└─────────────────┴─────────────────────────┴──────────┴──────────┴──────────┴──────────┘');
      return true;
    } else {
      console.log('❌ Failed to get BSE stocks data');
      return false;
    }
  } catch (error) {
    console.log('❌ Error testing BSE stocks:', error.message);
    return false;
  }
}

async function testIndianPortfolio() {
  console.log('\n💼 Testing Indian Portfolio Analysis...\n');
  
  const portfolio = [
    {
      symbol: 'HDFCBANK.NS',
      purchasePrice: 1490,
      quantity: 50
    },
    {
      symbol: 'BAJFINANCE.NS',
      purchasePrice: 6466,
      quantity: 15
    },
    {
      symbol: 'ICICIBANK.NS',
      purchasePrice: 780,
      quantity: 84
    },
    {
      symbol: 'RELIANCE.NS',
      purchasePrice: 2500,
      quantity: 20
    },
    {
      symbol: 'TCS.NS',
      purchasePrice: 3500,
      quantity: 10
    }
  ];
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/stocks/portfolio/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ portfolio })
    });
    
    const data = await response.json();
    
    if (data.success) {
      console.log('✅ Indian portfolio analysis completed successfully');
      
      const summary = data.data.summary;
      console.log('\n📊 Portfolio Summary:');
      console.log(`   Total Holdings: ${summary.totalHoldings}`);
      console.log(`   Successful Holdings: ${summary.successfulHoldings}`);
      console.log(`   Total Investment: ₹${summary.totalInvestment.toLocaleString()}`);
      console.log(`   Current Value: ₹${summary.totalCurrentValue.toLocaleString()}`);
      console.log(`   Total P&L: ₹${summary.totalGainLoss.toLocaleString()}`);
      console.log(`   Total P&L %: ${summary.totalGainLossPercent.toFixed(2)}%`);
      
      console.log('\n📋 Individual Holdings:');
      console.log('┌─────────────────┬─────────────────────────┬──────────┬──────────┬──────────┬──────────┬──────────┐');
      console.log('│ Symbol          │ Company Name            │ Purchase │ Current  │ Qty      │ P&L      │ P&L %    │');
      console.log('├─────────────────┼─────────────────────────┼──────────┼──────────┼──────────┼──────────┼──────────┤');
      
      data.data.holdings.forEach(holding => {
        if (holding.success) {
          const h = holding.data;
          console.log(`│ ${h.symbol.padEnd(15)} │ ${h.longName.substring(0, 21).padEnd(21)} │ ₹${h.purchasePrice.toString().padEnd(8)} │ ₹${h.currentPrice.toString().padEnd(8)} │ ${h.quantity.toString().padEnd(8)} │ ₹${h.gainLoss.toLocaleString().padEnd(8)} │ ${h.gainLossPercent.toFixed(2).padStart(7)}% │`);
        } else {
          console.log(`│ ${holding.symbol.padEnd(15)} │ ERROR: ${holding.error.substring(0, 21).padEnd(21)} │          │          │          │          │          │`);
        }
      });
      
      console.log('└─────────────────┴─────────────────────────┴──────────┴──────────┴──────────┴──────────┴──────────┘');
      return true;
    } else {
      console.log('❌ Portfolio analysis failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Error testing portfolio analysis:', error.message);
    return false;
  }
}

async function testSectorAnalysis() {
  console.log('\n🏭 Testing Indian Sector Analysis...\n');
  
  const sectors = ['technology', 'financial', 'healthcare', 'energy', 'consumer'];
  
  for (const sector of sectors) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/stocks/sector/${sector}`);
      const data = await response.json();
      
      if (data.success) {
        console.log(`✅ ${sector.charAt(0).toUpperCase() + sector.slice(1)} sector analysis:`);
        console.log(`   Total Stocks: ${data.data.totalStocks}`);
        console.log(`   Average P/E: ${data.data.averagePe}`);
        console.log(`   Total Market Cap: ₹${(data.data.totalMarketCap/1000000000).toFixed(1)}B`);
        console.log(`   Top Gainer: ${data.data.topGainers[0]?.symbol || 'N/A'} (${data.data.topGainers[0]?.changePercent?.toFixed(2) || 'N/A'}%)`);
        console.log(`   Top Loser: ${data.data.topLosers[0]?.symbol || 'N/A'} (${data.data.topLosers[0]?.changePercent?.toFixed(2) || 'N/A'}%)`);
        console.log('');
      } else {
        console.log(`❌ Failed to get ${sector} sector data`);
      }
    } catch (error) {
      console.log(`❌ Error testing ${sector} sector:`, error.message);
    }
  }
  
  return true;
}

async function runIndianMarketTests() {
  console.log('🧪 Starting Indian Markets Comprehensive Tests...\n');
  console.log('🇮🇳 Testing Portfolio Analysis API for Indian Stock Markets\n');
  
  const tests = [
    { name: 'NSE Stocks', fn: testNSEStocks },
    { name: 'BSE Stocks', fn: testBSEStocks },
    { name: 'Indian Portfolio Analysis', fn: testIndianPortfolio },
    { name: 'Sector Analysis', fn: testSectorAnalysis }
  ];
  
  const results = [];
  
  for (const test of tests) {
    const result = await test.fn();
    results.push({ name: test.name, success: result });
  }
  
  console.log('\n📊 Test Results Summary:');
  console.log('┌─────────────────────────┬─────────┐');
  console.log('│ Test                    │ Result  │');
  console.log('├─────────────────────────┼─────────┤');
  
  results.forEach(result => {
    console.log(`│ ${result.name.padEnd(23)} │ ${result.success ? '✅ PASS' : '❌ FAIL'} │`);
  });
  
  console.log('└─────────────────────────┴─────────┘');
  
  const allPassed = results.every(r => r.success);
  
  if (allPassed) {
    console.log('\n🎉 All Indian market tests passed!');
    console.log('🚀 Your API is ready for Indian stock market analysis!');
    console.log('📈 Supports both NSE (.NS) and BSE (.BO) symbols');
    console.log('💼 Comprehensive portfolio analysis with P&L tracking');
    console.log('🏭 Sector-wise analysis and market insights');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the logs above.');
  }
  
  return allPassed;
}

// Run all tests
runIndianMarketTests().catch(error => {
  console.error('Test runner error:', error);
  process.exit(1);
});
