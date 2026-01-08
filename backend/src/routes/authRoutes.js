// src/routes/authRoutes.js
import express from'express'
import { register, login, getProfile, logout } from'../controllers/authController.js'
import { protect } from'../middleware/authMiddleware.js'

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

// Protected routes
router.get('/profile', protect, getProfile);

export default router;