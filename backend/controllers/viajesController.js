// backend/controllers/viajesController.js
const Viaje = require('../models/Viaje');// Controlador para manejar la lógica de los viajes (CRUD)

const obtenerViajes = async (req, res) => {
    try {
        const viajes = await Viaje.obtenerTodos();
        res.status(200).json(viajes);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al obtener los viajes' });
    }
};

// NUEVA FUNCIÓN PARA PROCESAR LA CREACIÓN
const crearViaje = async (req, res) => {
    try {
        // Recibimos los datos que envía React
        const nuevoViaje = req.body; 
        const resultado = await Viaje.crear(nuevoViaje);
        
        // Devolvemos un código 201 (Creado) y el ID del nuevo viaje
        res.status(201).json({ mensaje: 'Viaje creado con éxito', id: resultado.insertId });
    } catch (error) {
        console.error('Error al crear el viaje:', error);
        res.status(500).json({ error: 'Error al guardar el viaje en la base de datos' });
    }
};
const borrarViaje = async (req, res) => {
    try {
        const { id } = req.params; // Capturamos el ID de la URL
        const resultado = await Viaje.borrar(id);
        
        // Si no se afectó ninguna fila, es que el viaje no existía
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: 'Viaje no encontrado' });
        }
        
        res.status(200).json({ mensaje: 'Viaje borrado correctamente' });
    } catch (error) {
        console.error('Error al borrar el viaje:', error);
        res.status(500).json({ error: 'Error al borrar el viaje de la base de datos' });
    }
};
const obtenerViajePorId = async (req, res) => {
    try {
        const viaje = await Viaje.obtenerPorId(req.params.id);
        if (!viaje) return res.status(404).json({ error: 'Viaje no encontrado' });
        res.status(200).json(viaje);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el viaje' });
    }
};

const actualizarViaje = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        
        const resultado = await Viaje.actualizar(id, datosActualizados);
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: 'Viaje no encontrado para actualizar' });
        }
        
        res.status(200).json({ mensaje: 'Viaje actualizado con éxito' });
    } catch (error) {
        console.error('Error al actualizar:', error);
        res.status(500).json({ error: 'Error al actualizar el viaje en la base de datos' });
    }
};

module.exports = {// Exportamos todas las funciones para que puedan ser usadas en las rutas
    obtenerViajes,
    crearViaje,
    borrarViaje,
    obtenerViajePorId, 
    actualizarViaje 
};