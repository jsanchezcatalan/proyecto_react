// backend/routes/viajesRoutes.js
const express = require('express');
const router = express.Router();
const viajesController = require('../controllers/viajesController');

router.get('/', viajesController.obtenerViajes);

// NUEVA RUTA POST
router.post('/', viajesController.crearViaje);

// NUEVA RUTA DELETE (Ejemplo: http://localhost:3001/api/viajes/5)
router.delete('/:id', viajesController.borrarViaje);

// Ruta GET para obtener un solo viaje para el formulario de edición
router.get('/:id', viajesController.obtenerViajePorId);

// Ruta PUT para enviar los datos actualizados
router.put('/:id', viajesController.actualizarViaje);

module.exports = router;