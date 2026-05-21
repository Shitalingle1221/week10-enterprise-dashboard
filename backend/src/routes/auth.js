// backend/src/routes/auth.js

import express from 'express';

import { login, logout, me, refreshToken, register } from '../controllers/authController.js';

import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);

router.post('/register', register);

router.get('/me', authenticateToken, me);

router.post('/refresh', refreshToken);

router.post('/logout', authenticateToken, logout);

export default router;
