const Joi = require('joi');

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }
    next();
  };
};

const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.query);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }
    next();
  };
};

const validateParams = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.params);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }
    next();
  };
};

// Common validation schemas
const schemas = {
  stockSymbol: Joi.object({
    symbol: Joi.string().pattern(/^[A-Za-z0-9.]+$/).min(1).max(20).required()
  }),
  
  multipleStocks: Joi.object({
    symbols: Joi.array().items(Joi.string().pattern(/^[A-Za-z0-9.]+$/).min(1).max(20)).min(1).max(10).required()
  }),
  
  portfolio: Joi.object({
    name: Joi.string().min(1).max(100).required(),
    description: Joi.string().max(500).optional(),
    stocks: Joi.array().items(
      Joi.object({
        symbol: Joi.string().required(),
        quantity: Joi.number().positive().required(),
        purchasePrice: Joi.number().positive().required()
      })
    ).min(1).required()
  }),
  
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
  })
};

module.exports = {
  validateRequest,
  validateQuery,
  validateParams,
  schemas
};
