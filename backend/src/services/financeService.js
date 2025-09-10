const config = require('../config');
const logger = require('../utils/logger');
const cache = require('../utils/cache');
const yahooFinance = require('yahoo-finance2').default;

class FinanceService {
  constructor() {
    this.cache = cache;
  }

  async getStockData(symbol) {
    try {
      // Check cache first
      const cacheKey = `stock_${symbol}`;
      const cachedData = this.cache.get(cacheKey);
      if (cachedData) {
        logger.info(`Returning cached data for ${symbol}`);
        return cachedData;
      }

      logger.info(`Fetching data for ${symbol} using yahoo-finance2`);

      // Fetch comprehensive data using yahoo-finance2
      const [quote, historical, quoteSummary] = await Promise.all([
        yahooFinance.quote(symbol),
        yahooFinance.historical(symbol, { 
          period1: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) 
        }),
        yahooFinance.quoteSummary(symbol, {
          modules: [
            'summaryDetail',
            'financialData',
            'defaultKeyStatistics',
            'calendarEvents',
            'incomeStatementHistory',
            'balanceSheetHistory',
            'cashflowStatementHistory',
            'assetProfile',
            'summaryProfile'
          ]
        })
      ]);

      if (!quote) {
        throw new Error(`No data found for symbol: ${symbol}`);
      }

      const currentPrice = quote.regularMarketPrice || quote.price || 0;
      const previousClose = quote.regularMarketPreviousClose || quote.previousClose || currentPrice;
      const change = currentPrice - previousClose;
      const changePercent = previousClose ? (change / previousClose) * 100 : 0;

      // Extract comprehensive financial data
      const financialData = quoteSummary?.financialData || {};
      const summaryDetail = quoteSummary?.summaryDetail || {};
      const defaultKeyStatistics = quoteSummary?.defaultKeyStatistics || {};
      const assetProfile = quoteSummary?.assetProfile || {};
      const summaryProfile = quoteSummary?.summaryProfile || {};
      const incomeStatement = quoteSummary?.incomeStatementHistory?.incomeStatementHistory || [];
      const balanceSheet = quoteSummary?.balanceSheetHistory?.balanceSheetHistory || [];
      const cashflowStatement = quoteSummary?.cashflowStatementHistory?.cashflowStatementHistory || [];

      // Get latest financial data
      const latestIncome = incomeStatement[0] || {};
      const latestBalance = balanceSheet[0] || {};
      const latestCashflow = cashflowStatement[0] || {};

      // Calculate key ratios
      const revenue = latestIncome.totalRevenue?.raw || 0;
      const ebitda = latestIncome.ebitda?.raw || 0;
      const netIncome = latestIncome.netIncome?.raw || 0;
      const totalDebt = latestBalance.totalDebt?.raw || 0;
      const totalEquity = latestBalance.totalStockholderEquity?.raw || 0;
      const operatingCashflow = latestCashflow.totalCashFromOperatingActivities?.raw || 0;
      const freeCashflow = latestCashflow.totalCashFromOperatingActivities?.raw - (latestCashflow.capitalExpenditures?.raw || 0) || 0;
      const bookValue = defaultKeyStatistics.bookValue?.raw || 0;

      const stockData = {
        // Basic Info
        symbol: symbol.toUpperCase(),
        longName: quote.longName || quote.shortName || symbol,
        exchange: quote.exchange || null,
        currency: quote.currency || 'USD',
        
        // Price Data
        currentPrice: Math.round(currentPrice * 100) / 100,
        previousClose: Math.round(previousClose * 100) / 100,
        change: Math.round(change * 100) / 100,
        changePercent: Math.round(changePercent * 100) / 100,
        high: quote.regularMarketDayHigh || quote.dayHigh || null,
        low: quote.regularMarketDayLow || quote.dayLow || null,
        open: quote.regularMarketOpen || quote.open || null,
        
        // Market Data
        marketCap: quote.marketCap || 0,
        volume: quote.regularMarketVolume || quote.volume || 0,
        avgVolume: summaryDetail.averageVolume?.raw || 0,
        
        // Valuation Ratios
        peRatio: quote.trailingPE || quote.forwardPE || null,
        priceToSales: defaultKeyStatistics.priceToSalesTrailing12Months || null,
        priceToBook: defaultKeyStatistics.priceToBook || null,
        pegRatio: defaultKeyStatistics.pegRatio || null,
        
        // Financial Metrics
        revenue: revenue,
        ebitda: ebitda,
        ebitdaMargin: revenue ? Math.round((ebitda / revenue) * 100 * 100) / 100 : null,
        netIncome: netIncome,
        netIncomeMargin: revenue ? Math.round((netIncome / revenue) * 100 * 100) / 100 : null,
        
        // Cash Flow
        operatingCashflow: operatingCashflow,
        freeCashflow: freeCashflow,
        cfoToEbitda: ebitda ? Math.round((operatingCashflow / ebitda) * 100 * 100) / 100 : null,
        cfoToPat: netIncome ? Math.round((operatingCashflow / netIncome) * 100 * 100) / 100 : null,
        
        // Balance Sheet
        totalDebt: totalDebt,
        totalEquity: totalEquity,
        debtToEquity: totalEquity ? Math.round((totalDebt / totalEquity) * 100 * 100) / 100 : null,
        bookValue: bookValue,
        
        // Earnings
        latestEarnings: quote.earnings || null,
        earningsGrowth: defaultKeyStatistics.earningsGrowth?.raw || null,
        revenueGrowth: defaultKeyStatistics.revenueGrowth?.raw || null,
        
        // Sector & Industry
        sector: quote.sector || assetProfile.sector || summaryProfile.sector || null,
        industry: quote.industry || assetProfile.industry || summaryProfile.industry || null,
        
        // Timestamps
        lastUpdated: new Date(),
        lastTradeTime: quote.regularMarketTime || null
      };

      // Cache the data for 5 minutes
      this.cache.set(cacheKey, stockData, 300);

      logger.info(`Successfully fetched data for ${symbol}`);
      return stockData;

    } catch (error) {
      logger.error(`Error fetching data for ${symbol}:`, { error: error.message });
      throw error;
    }
  }

  async getMultipleStockData(symbols) {
    try {
      logger.info(`Fetching data for ${symbols.length} symbols using yahoo-finance2`);
      
      const results = [];
      
      // Process symbols in batches to avoid rate limiting
      const batchSize = 5;
      for (let i = 0; i < symbols.length; i += batchSize) {
        const batch = symbols.slice(i, i + batchSize);
        
        const batchPromises = batch.map(async (symbol) => {
          try {
            const data = await this.getStockData(symbol);
            return {
              symbol: symbol,
              success: true,
              data: data,
              error: null
            };
          } catch (error) {
            return {
              symbol: symbol,
              success: false,
              data: null,
              error: error.message
            };
          }
        });
        
        const batchResults = await Promise.all(batchPromises);
        results.push(...batchResults);
        
        // Small delay between batches to avoid rate limiting
        if (i + batchSize < symbols.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
      
      return results;
    } catch (error) {
      logger.error('Error fetching multiple stock data:', { error: error.message });
      throw error;
    }
  }

  async getSectorData(sector) {
    try {
      logger.info(`Fetching sector data for ${sector} using yahoo-finance2`);
      
      // Define representative stocks for each sector
      const sectorSymbols = {
        'technology': ['AAPL', 'MSFT', 'GOOGL', 'NVDA', 'ADBE', 'ORCL', 'CRM', 'INTC'],
        'healthcare': ['JNJ', 'PFE', 'UNH', 'MRK', 'ABT', 'TMO', 'DHR', 'BMY'],
        'financial': ['JPM', 'BAC', 'V', 'MA', 'GS', 'WFC', 'C', 'AXP'],
        'consumer': ['AMZN', 'WMT', 'PG', 'KO', 'PEP', 'NKE', 'MCD', 'SBUX'],
        'energy': ['XOM', 'CVX', 'COP', 'SLB', 'EOG', 'KMI', 'PSX', 'VLO'],
        'industrial': ['BA', 'CAT', 'GE', 'HON', 'UPS', 'FDX', 'LMT', 'RTX'],
        'utilities': ['NEE', 'DUK', 'SO', 'AEP', 'EXC', 'XEL', 'SRE', 'PEG'],
        'materials': ['LIN', 'APD', 'SHW', 'ECL', 'DD', 'PPG', 'FCX', 'NEM']
      };
      
      const symbols = sectorSymbols[sector.toLowerCase()];
      if (!symbols) {
        return {
          sector: sector,
          totalStocks: 0,
          averagePe: 0,
          totalMarketCap: 0,
          topGainers: [],
          topLosers: []
        };
      }
      
      // Get data for sector representatives
      const stocksData = await this.getMultipleStockData(symbols);
      
      // Calculate sector metrics
      const successfulData = stocksData.filter(s => s.success);
      const peRatios = successfulData
        .map(s => s.data.peRatio)
        .filter(pe => pe !== null && pe > 0);
      const marketCaps = successfulData.map(s => s.data.marketCap);
      const changes = successfulData.map(s => s.data.changePercent);
      
      // Sort by performance
      const sortedByGain = successfulData
        .sort((a, b) => b.data.changePercent - a.data.changePercent);
      const sortedByLoss = successfulData
        .sort((a, b) => a.data.changePercent - b.data.changePercent);
      
      return {
        sector: sector,
        totalStocks: successfulData.length,
        averagePe: peRatios.length > 0 ? Math.round((peRatios.reduce((a, b) => a + b, 0) / peRatios.length) * 100) / 100 : 0,
        totalMarketCap: marketCaps.reduce((a, b) => a + b, 0),
        topGainers: sortedByGain.slice(0, 3).map(s => ({
          symbol: s.data.symbol,
          changePercent: s.data.changePercent,
          currentPrice: s.data.currentPrice
        })),
        topLosers: sortedByLoss.slice(0, 3).map(s => ({
          symbol: s.data.symbol,
          changePercent: s.data.changePercent,
          currentPrice: s.data.currentPrice
        }))
      };
    } catch (error) {
      logger.error(`Error fetching sector data for ${sector}:`, { error: error.message });
      // Return minimal data instead of failing completely
      return {
        sector: sector,
        totalStocks: 0,
        averagePe: 0,
        totalMarketCap: 0,
        topGainers: [],
        topLosers: []
      };
    }
  }

  async getPortfolioAnalysis(portfolioData) {
    try {
      logger.info(`Analyzing portfolio with ${portfolioData.length} holdings`);
      
      const results = [];
      let totalInvestment = 0;
      let totalCurrentValue = 0;
      
      for (const holding of portfolioData) {
        try {
          const symbol = holding.symbol;
          const purchasePrice = holding.purchasePrice || 0;
          const quantity = holding.quantity || 0;
          const investment = purchasePrice * quantity;
          
          // Get current market data
          const stockData = await this.getStockData(symbol);
          const currentPrice = stockData.currentPrice;
          const currentValue = currentPrice * quantity;
          const gainLoss = currentValue - investment;
          const gainLossPercent = investment ? (gainLoss / investment) * 100 : 0;
          
          totalInvestment += investment;
          totalCurrentValue += currentValue;
          
          const portfolioAnalysis = {
            // Basic holding info
            symbol: symbol,
            longName: stockData.longName,
            exchange: stockData.exchange,
            
            // Purchase details
            purchasePrice: purchasePrice,
            quantity: quantity,
            investment: investment,
            
            // Current market data
            currentPrice: currentPrice,
            currentValue: Math.round(currentValue * 100) / 100,
            
            // Performance
            gainLoss: Math.round(gainLoss * 100) / 100,
            gainLossPercent: Math.round(gainLossPercent * 100) / 100,
            
            // Market metrics
            marketCap: stockData.marketCap,
            peRatio: stockData.peRatio,
            priceToSales: stockData.priceToSales,
            priceToBook: stockData.priceToBook,
            
            // Financial metrics
            revenue: stockData.revenue,
            ebitda: stockData.ebitda,
            ebitdaMargin: stockData.ebitdaMargin,
            netIncome: stockData.netIncome,
            netIncomeMargin: stockData.netIncomeMargin,
            
            // Cash flow metrics
            operatingCashflow: stockData.operatingCashflow,
            freeCashflow: stockData.freeCashflow,
            cfoToEbitda: stockData.cfoToEbitda,
            cfoToPat: stockData.cfoToPat,
            
            // Balance sheet metrics
            debtToEquity: stockData.debtToEquity,
            bookValue: stockData.bookValue,
            
            // Growth metrics
            earningsGrowth: stockData.earningsGrowth,
            revenueGrowth: stockData.revenueGrowth,
            
            // Sector info
            sector: stockData.sector,
            industry: stockData.industry,
            
            // Timestamps
            lastUpdated: stockData.lastUpdated
          };
          
          results.push({
            success: true,
            data: portfolioAnalysis,
            error: null
          });
          
        } catch (error) {
          results.push({
            success: false,
            symbol: holding.symbol,
            data: null,
            error: error.message
          });
        }
      }
      
      // Calculate portfolio summary
      const totalGainLoss = totalCurrentValue - totalInvestment;
      const totalGainLossPercent = totalInvestment ? (totalGainLoss / totalInvestment) * 100 : 0;
      
      const portfolioSummary = {
        totalHoldings: portfolioData.length,
        successfulHoldings: results.filter(r => r.success).length,
        totalInvestment: Math.round(totalInvestment * 100) / 100,
        totalCurrentValue: Math.round(totalCurrentValue * 100) / 100,
        totalGainLoss: Math.round(totalGainLoss * 100) / 100,
        totalGainLossPercent: Math.round(totalGainLossPercent * 100) / 100,
        lastUpdated: new Date()
      };
      
      return {
        summary: portfolioSummary,
        holdings: results
      };
      
    } catch (error) {
      logger.error('Error in portfolio analysis:', { error: error.message });
      throw error;
    }
  }
}

module.exports = new FinanceService();
