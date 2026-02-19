// backend/models/Usuario.js
const db = require('../config/db');// Modelo para interactuar con la tabla de usuarios en la base de datos MySQL

const Usuario = {// Función para buscar un usuario por su email (usada en el login)
    buscarPorEmail: async (email) => {
        const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        return rows[0]; // Devuelve el usuario si existe, o undefined si no
    }
};

module.exports = Usuario;