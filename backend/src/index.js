// backend/src/index.js

import express from 'express';

import cors from 'cors';

import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';

import dashboardRoutes from './routes/dashboard.js';

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

// AUTH ROUTES

app.use(
  '/api/auth',
  authRoutes
);

// DASHBOARD ROUTES

app.use(
  '/api/dashboard',
  dashboardRoutes
);

const PORT =
  process.env.PORT || 3001;

app.listen(PORT, () => {

  console.log(`
====================================
🚀 ENTERPRISE API SERVER RUNNING
====================================

🌐 API:
http://localhost:${PORT}

🔐 LOGIN:
POST /api/auth/login

📊 DASHBOARD:
GET /api/dashboard/stats

====================================
  `);
});