const express = require('express');
const router = express.Router();
const { signup, login, me, logout } = require('../controllers/authController');
const authenticateToken = require('../middleware/authenticateToken');

// Public routes
router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);

// Protected route — requires valid JWT cookie
router.get('/me', authenticateToken, me);

module.exports = router;
