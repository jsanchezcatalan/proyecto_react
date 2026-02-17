// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para procesar el login (POST a /api/auth/login)
router.post('/login', authController.login);

module.exports = router;