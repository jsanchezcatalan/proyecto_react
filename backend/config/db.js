const mysql = require('mysql2');// Cargamos las variables de entorno desde el archivo .env
require('dotenv').config();// Configuración de la conexión a la base de datos MySQL usando variables de entorno

// Creamos un pool de conexiones para mejorar el rendimiento
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convertimos el pool para poder usar async/await
const promisePool = pool.promise();

// Comprobamos si la conexión es exitosa al arrancar
promisePool.getConnection()
    .then(connection => {
        console.log('✅ Conexión a la base de datos MySQL establecida con éxito.');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Error conectando a la base de datos. Revisa tus credenciales en el .env:', err.message);
    });

module.exports = promisePool;