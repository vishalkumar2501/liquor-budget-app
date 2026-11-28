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
app.use(cors());

// HTTP request logger
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  return res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || 'development'
  });
});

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
