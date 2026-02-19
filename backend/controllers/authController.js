// backend/controllers/authController.js
const Usuario = require('../models/Usuario');// Controlador para manejar la lógica de autenticación (login)

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // 1. Buscamos al usuario por su email
        const usuario = await Usuario.buscarPorEmail(email);
        
        // 2. Comprobamos si existe y si la contraseña es correcta
        if (!usuario || usuario.password !== password) {
            return res.status(401).json({ error: 'Email o contraseña incorrectos' });
        }
        
        // 3. Si todo va bien, devolvemos los datos del usuario (sin la contraseña, por seguridad)
        res.status(200).json({
            mensaje: 'Login exitoso',
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        });
    } catch (error) {
        console.error('Error en el login:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

module.exports = { login };