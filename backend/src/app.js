const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const directoryRoutes = require('./routes/directoryRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const splitRoutes = require('./routes/splitRoutes');
const reportRoutes = require('./routes/reportRoutes');

const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// Security HTTP headers
app.use(helmet());

// Cross-Origin Resource Sharing
const corsOptions = {
  origin: process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
    : '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-idempotency-key']
};
app.use(cors(corsOptions));

// HTTP request logger
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Health & Service Discovery Endpoints (for Render health check & uptime monitoring)
app.get('/', (req, res) => {
  return res.status(200).json({
    name: 'Liquor Budget App Backend API',
    status: 'UP',
    version: '1.0.0',
    documentation: 'Liquor Budget & Expense Management API (India)',
    healthCheck: '/api/health'
  });
});

const healthHandler = (req, res) => {
  return res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || 'development'
  });
};

app.get('/health', healthHandler);
app.get('/api/health', healthHandler);

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/budget', budgetRoutes);
app.use('/api/directory', directoryRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/splits', splitRoutes);
app.use('/api/reports', reportRoutes);

// Catch 404 for undefined routes
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
