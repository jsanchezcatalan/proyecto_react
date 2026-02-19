// backend/routes/viajesRoutes.js
const express = require('express');// Rutas relacionadas con los viajes (CRUD)
const router = express.Router();// Importamos el controlador de viajes
const viajesController = require('../controllers/viajesController');// Ruta GET para obtener todos los viajes (http://localhost:3001/api/viajes)

router.get('/', viajesController.obtenerViajes);

// RUTA POST
router.post('/', viajesController.crearViaje);

// RUTA DELETE (Ejemplo: http://localhost:3001/api/viajes/5)
router.delete('/:id', viajesController.borrarViaje);

// Ruta GET para obtener un solo viaje para el formulario de edición
router.get('/:id', viajesController.obtenerViajePorId);

// Ruta PUT para enviar los datos actualizados
router.put('/:id', viajesController.actualizarViaje);

module.exports = router;