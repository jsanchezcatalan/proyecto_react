// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors()); 
app.use(express.json()); 

// IMPORTAMOS Y USAMOS NUESTRAS RUTAS AQUÍ
const viajesRoutes = require('./routes/viajesRoutes');
const authRoutes = require('./routes/authRoutes');
app.use('/api/viajes', viajesRoutes);
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
    res.send('API del proyecto Viajes funcionando correctamente');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});