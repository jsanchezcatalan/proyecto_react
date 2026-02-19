// backend/routes/authRoutes.js
const express = require('express');// Rutas relacionadas con la autenticación (login)
const router = express.Router();// Importamos el controlador de autenticación
const authController = require('../controllers/authController');// Ruta para mostrar el formulario de login (GET a /api/auth/login)

// Ruta para procesar el login (POST a /api/auth/login)
router.post('/login', authController.login);

module.exports = router;