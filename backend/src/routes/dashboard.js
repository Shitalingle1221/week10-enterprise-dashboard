// src/routes/dashboardRoutes.js

import express from 'express';

import {
  getStats,
  getChartData,
  getRecentActivity,
  getReports,
} from '../controllers/dashboardController.js';

import {
  authenticateToken,
} from '../middleware/auth.js';

const router = express.Router();

router.get(
  '/stats',
  authenticateToken,
  getStats
);

router.get(
  '/charts',
  authenticateToken,
  getChartData
);

router.get(
  '/activity',
  authenticateToken,
  getRecentActivity
);

router.get(
  '/reports',
  authenticateToken,
  getReports
);

export default router;