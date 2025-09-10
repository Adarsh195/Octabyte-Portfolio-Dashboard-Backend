# Quick Start Guide

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Test the API:**
   ```bash
   # Health check
   curl http://localhost:3001/health
   
   # Get stock data
   curl http://localhost:3001/api/v1/stocks/AAPL
   
   # Get multiple stocks
   curl -X POST http://localhost:3001/api/v1/stocks/multiple \
     -H "Content-Type: application/json" \
     -d '{"symbols": ["AAPL", "GOOGL", "MSFT"]}'
   ```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Utilities
│   └── server.js        # Main server
├── tests/               # Test files
├── logs/                # Log files
├── .env                 # Environment variables
├── start.js             # Startup script
└── package.json
```

## 🔧 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests
- `npm run lint` - Check code quality
- `npm run setup` - Initial setup

## 🌐 API Endpoints

- `GET /health` - API health status
- `GET /api/v1/stocks/:symbol` - Get single stock data
- `POST /api/v1/stocks/multiple` - Get multiple stock data
- `GET /api/v1/stocks/sector/:sector` - Get sector data

## 📝 Environment Variables

Copy `env.example` to `.env` and configure as needed.

## 🧪 Testing

```bash
npm test
```

## 📊 Features

- ✅ Express.js REST API
- ✅ Input validation with Joi
- ✅ Rate limiting
- ✅ Caching with NodeCache
- ✅ Comprehensive logging
- ✅ Error handling
- ✅ Security headers
- ✅ CORS support
- ✅ Compression
- ✅ Testing with Jest
- ✅ Code quality with ESLint
