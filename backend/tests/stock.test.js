const request = require('supertest');
const app = require('../src/server');

describe('Stock API Endpoints', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const res = await request(app)
        .get('/health')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Portfolio API is running');
    });
  });

  describe('GET /api/v1/stocks/:symbol', () => {
    it('should return stock data for valid symbol', async () => {
      const res = await request(app)
        .get('/api/v1/stocks/AAPL')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('symbol');
      expect(res.body.data).toHaveProperty('currentPrice');
    });

    it('should return 400 for invalid symbol', async () => {
      const res = await request(app)
        .get('/api/v1/stocks/')
        .expect(404);
    });
  });

  describe('POST /api/v1/stocks/multiple', () => {
    it('should return data for multiple stocks', async () => {
      const symbols = ['AAPL', 'GOOGL', 'MSFT'];
      const res = await request(app)
        .post('/api/v1/stocks/multiple')
        .send({ symbols })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(3);
    });

    it('should return 400 for empty symbols array', async () => {
      const res = await request(app)
        .post('/api/v1/stocks/multiple')
        .send({ symbols: [] })
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });
});
