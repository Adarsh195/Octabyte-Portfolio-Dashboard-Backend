# Portfolio Backend with Real Financial Data

A comprehensive backend solution that provides real-time financial data using `yahoo-finance2` npm package directly in Node.js.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │  Node.js API    │
│   (Any Client)  │◄──►│   (Port 3001)   │
│                 │    │ + yahoo-finance2│
└─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Automated Setup (Recommended)
```bash
# Start the backend service
./start-services.sh
```

### Manual Setup
```bash
cd backend
npm install
npm start
```

## 📊 API Endpoints

### Node.js Backend (Port 3001)
- `GET /health` - API health check
- `GET /api/v1/health` - API v1 health check
- `GET /api/v1/stocks/:symbol` - Get single stock data
- `POST /api/v1/stocks/multiple` - Get multiple stocks data
- `GET /api/v1/stocks/sector/:sector` - Get sector data

## 🧪 Testing the API

```bash
# Health check
curl http://localhost:3001/health

# Get single stock data
curl http://localhost:3001/api/v1/stocks/AAPL

# Get multiple stocks
curl -X POST http://localhost:3001/api/v1/stocks/multiple \
  -H "Content-Type: application/json" \
  -d '{"symbols": ["AAPL", "GOOGL", "MSFT"]}'

# Get sector data
curl http://localhost:3001/api/v1/stocks/sector/technology
```

## 📁 Project Structure

```
DPD/
├── backend/                 # Node.js API Server
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # API handlers
│   │   ├── middleware/     # Custom middleware
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utilities
│   │   └── server.js       # Main server
│   ├── logs/               # Log files
│   ├── .env                # Environment variables
│   └── package.json
├── start-services.sh       # Startup script
├── test-services.js        # Test script
└── README.md
```

## 🔧 Features

### Node.js Backend
- **Express.js** REST API with clean architecture
- **Real-time data** from Yahoo Finance using `yahoo-finance2`
- **Caching system** using NodeCache
- **Rate limiting** and security features
- **Comprehensive logging** and error handling
- **Input validation** using Joi
- **Batch processing** for multiple stocks
- **Sector analysis** with representative stocks

## 📈 Data Format

The API returns comprehensive stock data:

```json
{
  "success": true,
  "message": "Stock data retrieved successfully",
  "data": {
    "symbol": "AAPL",
    "currentPrice": 195.22,
    "previousClose": 193.07,
    "peRatio": 37.98,
    "marketCap": 211308560,
    "volume": 670121,
    "latestEarnings": 6.13,
    "lastUpdated": "2025-01-27T10:30:00.000Z",
    "change": 2.15,
    "changePercent": 1.11,
    "high": 196.50,
    "low": 192.80,
    "open": 193.50,
    "currency": "USD",
    "exchange": "NASDAQ",
    "longName": "Apple Inc.",
    "sector": "Technology",
    "industry": "Consumer Electronics"
  }
}
```

## 🌐 Environment Variables

### Node.js Backend (.env)
```env
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CACHE_TTL=300000
```

## 🛠️ Development

### Adding New Features
1. **New API endpoints**: Add to `backend/src/routes/`
2. **New data sources**: Modify `backend/src/services/financeService.js`
3. **New business logic**: Add to `backend/src/services/`

### Debugging
- **Node.js logs**: Check `backend/logs/app.log`
- **API testing**: Use curl, Postman, or `node test-services.js`

## 🚀 Production Deployment

1. **Set environment variables** for production
2. **Use process managers** (PM2 for Node.js)
3. **Set up reverse proxy** (nginx)
4. **Configure monitoring** and health checks
5. **Set up logging** aggregation

## 📝 Dependencies

### Node.js Backend
- express, cors, helmet, morgan
- dotenv, express-rate-limit
- node-cache, joi, compression
- yahoo-finance2, node-fetch

## 🔍 Troubleshooting

### Common Issues
1. **Port conflicts**: Check if port 3001 is available
2. **Node.js dependencies**: Run `npm install` in backend directory
3. **Yahoo Finance API**: Check internet connection and API limits

### Logs
- **Node.js**: `backend/logs/app.log`
- **Startup script**: Console output

## 🧪 Testing

Run the comprehensive test suite:
```bash
node test-services.js
```

This will test:
- Health check endpoint
- Single stock data retrieval
- Multiple stocks data retrieval
- Sector data analysis

## 📄 License

MIT License