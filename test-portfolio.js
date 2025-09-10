#!/usr/bin/env node

/**
 * Comprehensive Portfolio Analysis Test Script
 * Tests the enhanced financial data API with comprehensive metrics
 */

const fetch = require('node-fetch');

const API_BASE_URL = 'http://localhost:3001';

async function testEnhancedStockData() {
  console.log('📈 Testing Enhanced Stock Data...');
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/stocks/AAPL`);
    const data = await response.json();
    
    if (data.success) {
      console.log('✅ Enhanced stock data retrieved successfully');
      console.log('   Basic Info:', {
        symbol: data.data.symbol,
        name: data.data.longName,
        exchange: data.data.exchange,
        currency: data.data.currency
      });
      
      console.log('   Price Data:', {
        currentPrice: data.data.currentPrice,
        change: data.data.change,
        changePercent: data.data.changePercent + '%',
        high: data.data.high,
        low: data.data.low
      });
      
      console.log('   Market Data:', {
        marketCap: data.data.marketCap,
        volume: data.data.volume,
        peRatio: data.data.peRatio,
        priceToBook: data.data.priceToBook
      });
      
      console.log('   Financial Metrics:', {
        revenue: data.data.revenue,
        ebitda: data.data.ebitda,
        ebitdaMargin: data.data.ebitdaMargin + '%',
        netIncome: data.data.netIncome,
        netIncomeMargin: data.data.netIncomeMargin + '%'
      });
      
      console.log('   Cash Flow:', {
        operatingCashflow: data.data.operatingCashflow,
        freeCashflow: data.data.freeCashflow,
        cfoToEbitda: data.data.cfoToEbitda + '%',
        cfoToPat: data.data.cfoToPat + '%'
      });
      
      console.log('   Balance Sheet:', {
        totalDebt: data.data.totalDebt,
        totalEquity: data.data.totalEquity,
        debtToEquity: data.data.debtToEquity + '%',
        bookValue: data.data.bookValue
      });
      
      return true;
    } else {
      console.log('❌ Failed to get enhanced stock data');
      return false;
    }
  } catch (error) {
    console.log('❌ Error testing enhanced stock data:', error.message);
    return false;
  }
}

async function testPortfolioAnalysis() {
  console.log('\n💼 Testing Portfolio Analysis...');
  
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
      console.log('✅ Portfolio analysis completed successfully');
      
      const summary = data.data.summary;
      console.log('\n📊 Portfolio Summary:');
      console.log(`   Total Holdings: ${summary.totalHoldings}`);
      console.log(`   Successful Holdings: ${summary.successfulHoldings}`);
      console.log(`   Total Investment: ₹${summary.totalInvestment.toLocaleString()}`);
      console.log(`   Current Value: ₹${summary.totalCurrentValue.toLocaleString()}`);
      console.log(`   Total Gain/Loss: ₹${summary.totalGainLoss.toLocaleString()}`);
      console.log(`   Total Gain/Loss %: ${summary.totalGainLossPercent.toFixed(2)}%`);
      
      console.log('\n📋 Individual Holdings:');
      data.data.holdings.forEach((holding, index) => {
        if (holding.success) {
          const h = holding.data;
          console.log(`   ${index + 1}. ${h.symbol} (${h.longName})`);
          console.log(`      Purchase: ₹${h.purchasePrice} × ${h.quantity} = ₹${h.investment.toLocaleString()}`);
          console.log(`      Current: ₹${h.currentPrice} × ${h.quantity} = ₹${h.currentValue.toLocaleString()}`);
          console.log(`      P&L: ₹${h.gainLoss.toLocaleString()} (${h.gainLossPercent.toFixed(2)}%)`);
          console.log(`      P/E: ${h.peRatio}, P/B: ${h.priceToBook}`);
          console.log(`      Market Cap: ₹${h.marketCap.toLocaleString()}`);
          console.log('');
        } else {
          console.log(`   ${index + 1}. ${holding.symbol} - ERROR: ${holding.error}`);
        }
      });
      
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
  console.log('\n🏭 Testing Sector Analysis...');
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/stocks/sector/technology`);
    const data = await response.json();
    
    if (data.success) {
      console.log('✅ Sector analysis completed successfully');
      console.log('   Sector Info:', {
        sector: data.data.sector,
        totalStocks: data.data.totalStocks,
        averagePe: data.data.averagePe,
        totalMarketCap: data.data.totalMarketCap
      });
      
      console.log('   Top Gainers:', data.data.topGainers.map(g => 
        `${g.symbol}: ${g.changePercent.toFixed(2)}%`
      ).join(', '));
      
      console.log('   Top Losers:', data.data.topLosers.map(l => 
        `${l.symbol}: ${l.changePercent.toFixed(2)}%`
      ).join(', '));
      
      return true;
    } else {
      console.log('❌ Sector analysis failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Error testing sector analysis:', error.message);
    return false;
  }
}

async function runAllTests() {
  console.log('🧪 Starting Comprehensive Portfolio Analysis Tests...\n');
  
  const tests = [
    { name: 'Enhanced Stock Data', fn: testEnhancedStockData },
    { name: 'Portfolio Analysis', fn: testPortfolioAnalysis },
    { name: 'Sector Analysis', fn: testSectorAnalysis }
  ];
  
  const results = [];
  
  for (const test of tests) {
    const result = await test.fn();
    results.push({ name: test.name, success: result });
  }
  
  console.log('\n📊 Test Results Summary:');
  results.forEach(result => {
    console.log(`   ${result.name}: ${result.success ? '✅ PASSED' : '❌ FAILED'}`);
  });
  
  const allPassed = results.every(r => r.success);
  
  if (allPassed) {
    console.log('\n🎉 All tests passed! Your portfolio analysis API is working perfectly!');
    console.log('🚀 Ready to analyze comprehensive financial data for any portfolio!');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the logs above.');
  }
  
  return allPassed;
}

// Run all tests
runAllTests().catch(error => {
  console.error('Test runner error:', error);
  process.exit(1);
});
