// backend/models/Usuario.js
const db = require('../config/db');

const Usuario = {
    buscarPorEmail: async (email) => {
        const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        return rows[0]; // Devuelve el usuario si existe, o undefined si no
    }
};

module.exports = Usuario;