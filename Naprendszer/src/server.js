const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();
 
const app = express();
 
app.use(cors());
app.use(express.json());
 
 
// Adatbázis kapcsolat
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});


// Adatbázis kapcsolat ellenőrzése
db.connect((err) => {
    if (err) {
        console.log('Adatbázis kapcsolódási hiba:', err);
        return;
    }
 
    console.log('Sikeres adatbázis kapcsolat!');
});
 
// Szerver indítása
const PORT = 3000;
 
app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
});