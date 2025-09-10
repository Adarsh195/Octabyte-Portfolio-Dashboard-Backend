# Portfolio Analysis API Documentation

## 🚀 Overview

This API provides comprehensive financial data analysis for individual stocks and complete portfolios using real-time data from Yahoo Finance via the `yahoo-finance2` package.

## 📊 Available Endpoints

### 1. Health Check
```
GET /health
```
**Response:**
```json
{
  "success": true,
  "message": "Portfolio API is running",
  "timestamp": "2025-01-27T10:30:00.000Z",
  "version": "1.0.0"
}
```

### 2. Single Stock Data
```
GET /api/v1/stocks/{symbol}
```
**Parameters:**
- `symbol`: Stock symbol (e.g., `AAPL`, `HDFCBANK.NS`, `RELIANCE.NS`)

**Response:**
```json
{
  "success": true,
  "message": "Stock data retrieved successfully",
  "data": {
    "symbol": "AAPL",
    "longName": "Apple Inc.",
    "exchange": "NMS",
    "currency": "USD",
    "currentPrice": 234.35,
    "previousClose": 237.88,
    "change": -3.53,
    "changePercent": -1.48,
    "high": 238.78,
    "low": 233.37,
    "open": 237,
    "marketCap": 3477847670784,
    "volume": 65167049,
    "avgVolume": 0,
    "peRatio": 35.56,
    "priceToSales": null,
    "priceToBook": 52.89,
    "pegRatio": null,
    "revenue": 0,
    "ebitda": 0,
    "ebitdaMargin": null,
    "netIncome": 0,
    "netIncomeMargin": null,
    "operatingCashflow": 0,
    "freeCashflow": 0,
    "cfoToEbitda": null,
    "cfoToPat": null,
    "totalDebt": 0,
    "totalEquity": 0,
    "debtToEquity": null,
    "bookValue": 0,
    "latestEarnings": null,
    "earningsGrowth": null,
    "revenueGrowth": null,
    "sector": null,
    "industry": null,
    "lastUpdated": "2025-01-27T10:30:00.000Z",
    "lastTradeTime": "2025-01-27T20:00:01.000Z"
  }
}
```

### 3. Multiple Stocks Data
```
POST /api/v1/stocks/multiple
```
**Request Body:**
```json
{
  "symbols": ["AAPL", "MSFT", "GOOGL"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Stock data retrieved successfully",
  "data": [
    {
      "symbol": "AAPL",
      "success": true,
      "data": { /* stock data object */ },
      "error": null
    }
  ]
}
```

### 4. Portfolio Analysis
```
POST /api/v1/stocks/portfolio/analyze
```
**Request Body:**
```json
{
  "portfolio": [
    {
      "symbol": "HDFCBANK.NS",
      "purchasePrice": 1490,
      "quantity": 50
    },
    {
      "symbol": "BAJFINANCE.NS",
      "purchasePrice": 6466,
      "quantity": 15
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Portfolio analysis completed successfully",
  "data": {
    "summary": {
      "totalHoldings": 2,
      "successfulHoldings": 2,
      "totalInvestment": 237010,
      "totalCurrentValue": 180394.3,
      "totalGainLoss": -56615.7,
      "totalGainLossPercent": -23.89,
      "lastUpdated": "2025-01-27T10:30:00.000Z"
    },
    "holdings": [
      {
        "success": true,
        "data": {
          "symbol": "HDFCBANK.NS",
          "longName": "HDFC Bank Limited",
          "exchange": "NSI",
          "purchasePrice": 1490,
          "quantity": 50,
          "investment": 74500,
          "currentPrice": 965.15,
          "currentValue": 48257.5,
          "gainLoss": -26242.5,
          "gainLossPercent": -35.22,
          "marketCap": 14818914336768,
          "peRatio": 22.06,
          "priceToSales": null,
          "priceToBook": 2.72,
          "revenue": 0,
          "ebitda": 0,
          "ebitdaMargin": null,
          "netIncome": 0,
          "netIncomeMargin": null,
          "operatingCashflow": 0,
          "freeCashflow": 0,
          "cfoToEbitda": null,
          "cfoToPat": null,
          "debtToEquity": null,
          "bookValue": 0,
          "earningsGrowth": null,
          "revenueGrowth": null,
          "sector": null,
          "industry": null,
          "lastUpdated": "2025-01-27T10:30:00.000Z"
        },
        "error": null
      }
    ]
  }
}
```

### 5. Sector Analysis
```
GET /api/v1/stocks/sector/{sector}
```
**Parameters:**
- `sector`: Sector name (e.g., `technology`, `healthcare`, `financial`, `consumer`, `energy`)

**Response:**
```json
{
  "success": true,
  "message": "Sector data retrieved successfully",
  "data": {
    "sector": "technology",
    "totalStocks": 8,
    "averagePe": 35.78,
    "totalMarketCap": 15421518897152,
    "topGainers": [
      {
        "symbol": "AAPL",
        "changePercent": -1.48,
        "currentPrice": 234.35
      }
    ],
    "topLosers": [
      {
        "symbol": "AAPL",
        "changePercent": -1.48,
        "currentPrice": 234.35
      }
    ]
  }
}
```

## 📈 Data Fields Explained

### Basic Information
- `symbol`: Stock symbol
- `longName`: Full company name
- `exchange`: Stock exchange (NMS, NSI, etc.)
- `currency`: Currency code (USD, INR, etc.)

### Price Data
- `currentPrice`: Current market price
- `previousClose`: Previous day's closing price
- `change`: Price change from previous close
- `changePercent`: Percentage change from previous close
- `high`: Day's highest price
- `low`: Day's lowest price
- `open`: Day's opening price

### Market Data
- `marketCap`: Market capitalization
- `volume`: Trading volume
- `avgVolume`: Average trading volume

### Valuation Ratios
- `peRatio`: Price-to-Earnings ratio
- `priceToSales`: Price-to-Sales ratio
- `priceToBook`: Price-to-Book ratio
- `pegRatio`: PEG ratio (P/E to Growth)

### Financial Metrics
- `revenue`: Total revenue (TTM)
- `ebitda`: EBITDA (TTM)
- `ebitdaMargin`: EBITDA margin percentage
- `netIncome`: Net income (TTM)
- `netIncomeMargin`: Net income margin percentage

### Cash Flow Metrics
- `operatingCashflow`: Operating cash flow
- `freeCashflow`: Free cash flow
- `cfoToEbitda`: CFO to EBITDA ratio
- `cfoToPat`: CFO to PAT ratio

### Balance Sheet Metrics
- `totalDebt`: Total debt
- `totalEquity`: Total equity
- `debtToEquity`: Debt-to-Equity ratio
- `bookValue`: Book value per share

### Growth Metrics
- `earningsGrowth`: Earnings growth rate
- `revenueGrowth`: Revenue growth rate

## 🌍 Supported Markets

### US Stocks
- Use symbol as-is: `AAPL`, `MSFT`, `GOOGL`

### Indian Stocks (NSE)
- Add `.NS` suffix: `HDFCBANK.NS`, `RELIANCE.NS`, `TCS.NS`

### Indian Stocks (BSE)
- Add `.BO` suffix: `HDFCBANK.BO`, `RELIANCE.BO`

## ✅ Symbol Format & Validation

- Symbols support alphanumeric characters and a dot for exchange suffix.
- Examples: `AAPL`, `MSFT`, `HDFCBANK.NS`, `RELIANCE.BO`.
- Constraints:
  - Single symbol param: 1–20 characters, regex: `^[A-Za-z0-9.]+$`
  - Multiple symbols: array of 1–10 items, each matches the same regex
- Common validation errors:
  - 400 `"symbol" must only contain alpha-numeric characters` (if dot missing for Indian symbols prior to update)
  - 400 invalid body shape for multiple/portfolio requests

## 🚀 Usage Examples

### 1. Get Apple Stock Data
```bash
curl http://localhost:3001/api/v1/stocks/AAPL
```

### 2. Analyze Portfolio
```bash
curl -X POST http://localhost:3001/api/v1/stocks/portfolio/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "portfolio": [
      {
        "symbol": "HDFCBANK.NS",
        "purchasePrice": 1490,
        "quantity": 50
      },
      {
        "symbol": "BAJFINANCE.NS",
        "purchasePrice": 6466,
        "quantity": 15
      }
    ]
  }'
```

### 3. Get Technology Sector Data
```bash
curl http://localhost:3001/api/v1/stocks/sector/technology
```

## ⚡ Performance Features

- **Caching**: 5-minute cache for all stock data
- **Rate Limiting**: Built-in rate limiting to avoid API limits
- **Batch Processing**: Efficient processing of multiple stocks
- **Error Handling**: Comprehensive error handling and fallbacks

## 🔧 Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

Common HTTP status codes:
- `200`: Success
- `400`: Bad Request (invalid parameters)
- `404`: Not Found (invalid symbol)
- `500`: Internal Server Error

## 📝 Notes

- All financial data is in the stock's native currency
- Some financial metrics may be `null` if not available
- Indian stocks require `.NS` or `.BO` suffix
- Data is cached for 5 minutes to improve performance
- The API uses Yahoo Finance as the data source
