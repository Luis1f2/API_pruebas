const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

pool.getConnection()
    .then(() => console.log('👍 Conexión exitosa a MySQL a si se hace pibe'))
    .catch(err => {
        console.error('💀 No funca la conexion porque:', err.message);
        process.exit(1);
    });

module.exports = pool;
