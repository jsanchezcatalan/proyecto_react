// backend/models/Viaje.js
const db = require('../config/db');// Modelo para interactuar con la tabla de viajes en la base de datos MySQL

const Viaje = {// Método para obtener todos los viajes
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM viajes');
        return rows;
    },
    // NUEVO MÉTODO PARA INSERTAR
    crear: async (nuevoViaje) => {// Desestructuramos los datos del nuevo viaje
        const { destino, descripcion, precio, dias, imagen_url } = nuevoViaje;
        const [result] = await db.query(
            'INSERT INTO viajes (destino, descripcion, precio, dias, imagen_url) VALUES (?, ?, ?, ?, ?)',
            [destino, descripcion, precio, dias, imagen_url]
        );
        return result;
    },
    borrar: async (id) => {// Método para borrar un viaje por su ID
        const [result] = await db.query('DELETE FROM viajes WHERE id = ?', [id]);
        return result;
    },
    // Método para obtener un solo viaje por su ID
    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM viajes WHERE id = ?', [id]);
        return rows[0]; // Devolvemos solo el primer resultado (el viaje exacto)
    },

    // Método para actualizar un viaje
    actualizar: async (id, datosActualizados) => {
        const { destino, descripcion, precio, dias, imagen_url } = datosActualizados;
        const [result] = await db.query(
            'UPDATE viajes SET destino = ?, descripcion = ?, precio = ?, dias = ?, imagen_url = ? WHERE id = ?',
            [destino, descripcion, precio, dias, imagen_url, id]
        );
        return result;
    }

};

module.exports = Viaje;