// backend/server.js
const express = require('express');// Importamos Express para crear el servidor
const cors = require('cors');// Importamos CORS para permitir solicitudes desde el frontend
require('dotenv').config();// Cargamos las variables de entorno desde el archivo .env

const app = express();// Creamos una instancia de Express

app.use(cors()); // Habilitamos CORS para todas las rutas
app.use(express.json()); // Middleware para parsear JSON en las solicitudes entrantes

// IMPORTAMOS Y USAMOS NUESTRAS RUTAS AQUÍ
const viajesRoutes = require('./routes/viajesRoutes');// Importamos las rutas de viajes
const authRoutes = require('./routes/authRoutes');// Importamos las rutas de autenticación
app.use('/api/viajes', viajesRoutes);// Usamos las rutas de viajes con el prefijo /api/viajes
app.use('/api/auth', authRoutes);// Usamos las rutas de autenticación con el prefijo /api/auth
app.get('/', (req, res) => {// Ruta raíz para verificar que el servidor está funcionando
    res.send('API del proyecto Viajes funcionando correctamente');
});

const PORT = process.env.PORT || 3001;// Definimos el puerto en el que correrá el servidor (puede ser configurado en el .env)
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});