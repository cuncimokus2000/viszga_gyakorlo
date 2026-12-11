 
const mysql = require('mysql2');
require('dotenv').config();
 
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: 3307,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
 
db.connect((err) => {
    if (err) {
        console.error('Adatbázis kapcsolódási hiba:', err);
    } else {
        console.log('Sikeres adatbázis kapcsolat!');
    }
});
 
module.exports = db;