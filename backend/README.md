# Portfolio Backend API

A clean and robust Node.js backend API for financial data management, built with Express.js and featuring comprehensive data handling, caching, rate limiting, and error handling.

## Features

- **RESTful API** with Express.js
- **Financial Data Service** with mock Yahoo Finance and Google Finance integration
- **Caching System** using NodeCache for improved performance
- **Rate Limiting** to prevent API abuse
- **Input Validation** using Joi
- **Comprehensive Logging** with file and console output
- **Error Handling** with custom error middleware
- **Security** with Helmet.js and CORS
- **Modular Architecture** for easy extension

## Technology Stack

- **Runtime**: Node.js (>=18.0.0)
- **Framework**: Express.js
- **Caching**: NodeCache
- **Validation**: Joi
- **Security**: Helmet, CORS
- **Logging**: Custom logger with file output
- **Environment**: dotenv

## Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   │   └── index.js      # Main configuration
│   ├── controllers/      # Route controllers
│   │   └── stockController.js
│   ├── middleware/       # Custom middleware
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   └── validation.js
│   ├── routes/          # API routes
│   │   ├── index.js
│   │   └── stockRoutes.js
│   ├── services/        # Business logic
│   │   └── financeService.js
│   ├── utils/           # Utility functions
│   │   ├── cache.js
│   │   ├── logger.js
│   │   └── response.js
│   └── server.js        # Main server file
├── logs/                # Log files (created at runtime)
├── .env.example         # Environment variables template
├── .gitignore
├── package.json
├── start.js             # Startup script
└── README.md
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## Environment Variables

Copy `env.example` to `.env` and configure the following variables:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# API Configuration
API_BASE_URL=http://localhost:3001
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Cache Configuration
CACHE_TTL=300000
CACHE_CHECK_PERIOD=120000

# External APIs
YAHOO_FINANCE_BASE_URL=https://finance.yahoo.com
GOOGLE_FINANCE_BASE_URL=https://www.google.com/finance

# Security
JWT_SECRET=your_jwt_secret_key_here
API_KEY=your_api_key_here

# Logging
LOG_LEVEL=info
LOG_FILE=logs/app.log
```

## API Endpoints

### Health Check
- `GET /health` - API health status
- `GET /api/v1/stocks/health` - Stock service health

### Stock Data
- `GET /api/v1/stocks/:symbol` - Get single stock data
- `POST /api/v1/stocks/multiple` - Get multiple stock data
- `GET /api/v1/stocks/sector/:sector` - Get sector data

### Example Requests

**Get single stock data:**
```bash
curl http://localhost:3001/api/v1/stocks/AAPL
```

**Get multiple stock data:**
```bash
curl -X POST http://localhost:3001/api/v1/stocks/multiple \
  -H "Content-Type: application/json" \
  -d '{"symbols": ["AAPL", "GOOGL", "MSFT"]}'
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run setup` - Initial setup


## Logging

The application logs to both console and file:
- **Console**: Development mode shows all logs
- **File**: All logs are written to `logs/app.log`

Log levels: `info`, `error`, `warn`, `debug`

## Caching

The API implements in-memory caching using NodeCache:
- **TTL**: 5 minutes (configurable)
- **Check Period**: 2 minutes
- **Cache Keys**: `stock_${symbol}`

## Rate Limiting

- **Window**: 15 minutes
- **Max Requests**: 100 per IP
- **Headers**: Standard rate limit headers included

## Error Handling

The API includes comprehensive error handling:
- **Validation Errors**: 400 Bad Request
- **Not Found**: 404 Not Found
- **Rate Limit**: 429 Too Many Requests
- **Server Errors**: 500 Internal Server Error

## Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Request throttling
- **Input Validation**: Joi schema validation
- **Error Sanitization**: Safe error responses

## Development

### Adding New Features
1. Add services in `src/services/`
2. Create controllers in `src/controllers/`
3. Define routes in `src/routes/`
4. Add utilities in `src/utils/`

## Production Deployment

1. Set `NODE_ENV=production`
2. Configure production database
3. Set up proper logging
4. Configure reverse proxy (nginx)
5. Set up monitoring and health checks

## License

MIT License
