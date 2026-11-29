import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import apiRouter from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Configure CORS
const allowedOrigins = config.clientOrigin === '*'
  ? '*'
  : config.clientOrigin.split(',').map((o) => o.trim());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins === '*' || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    if (config.nodeEnv !== 'production' && (origin.includes('localhost') || origin.includes('127.0.0.1'))) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked: Origin ${origin} is not allowed.`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsers with size limits
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Request Logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// Root endpoint with API discovery
app.get('/', (req, res) => {
  res.json({
    name: 'Femora Hormonal & Reproductive Health REST API',
    version: '1.0.0',
    status: 'healthy',
    environment: config.nodeEnv,
    description: 'Backend services for Femora Health Hub',
    endpoints: {
      health: 'GET /api/health',
      specialists: 'GET /api/specialists',
      appointments: 'POST /api/appointments, GET /api/appointments',
      symptoms: 'GET /api/symptoms',
      symptomMatch: 'POST /api/symptoms/match',
      guides: 'GET /api/guides/hormonal, GET /api/guides/reproductive',
      diagnostics: 'GET /api/diagnostics',
      faqs: 'GET /api/faqs',
      toolkits: 'GET /api/toolkits, POST /api/toolkits/:id/download'
    }
  });
});

// Mount API router
app.use('/api', apiRouter);

// 404 Handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `Endpoint not found: ${req.method} ${req.originalUrl}`
  });
});

// Global Error Handler
app.use(errorHandler);

// Start Server
const server = app.listen(config.port, () => {
  console.log(`=========================================`);
  console.log(` Femora Health Hub Backend Server Running`);
  console.log(` Environment: ${config.nodeEnv}`);
  console.log(` Port:        ${config.port}`);
  console.log(` URL:         http://localhost:${config.port}`);
  console.log(`=========================================`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Closing HTTP server...');
  server.close(() => process.exit(0));
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Closing HTTP server...');
  server.close(() => process.exit(0));
});
