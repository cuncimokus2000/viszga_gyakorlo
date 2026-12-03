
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

db.connect((err) => {
    if (err) {
        console.log('Adatbázis kapcsolódási hiba:', err);
        return;
    }

    console.log('Sikeres adatbázis kapcsolat!');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
});

//Apik


app.get('/api/bolygok', (req, res) => {

    const sql = `
        SELECT *
        FROM bolygok b
        INNER JOIN bolygo_tipusok bt
        ON b.tipus_id = bt.tipus_id
    `;

    db.query(sql, (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbázis lekérdezési hiba!'
            });
        }

        res.status(200).json(eredmeny);

    });

});


app.delete('/api/torles', (req, res) => {

    const id = req.body.id;

    const sql = `
        DELETE FROM bolygok
        WHERE bolygo_id = ?
    `;

    db.query(sql, [id], (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbázis hiba!'
            });
        }

        if (eredmeny.affectedRows === 0) {
            return res.status(404).json({
                uzenet: 'Nincs ilyen bolygó!'
            });
        }

        res.status(200).json({
            uzenet: 'Sikeres törlés!'
        });

    });

});

app.post('/api/ujbolygo', (req, res) => {

    const {
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        leiras
    } = req.body;

    if (!neve || !tipus_id || tomeg == null ||
        egyenlitori_sugar == null || holdak_szama == null ||
        nap_tavolsag == null || !leiras) {

        return res.status(400).json({
            uzenet: 'A név megadása kötelező'
        });

    }

    const sql = `
        INSERT INTO bolygok
        (neve, tipus_id, tomeg, egyenlitori_sugar,
        holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url)
        VALUES (?, ?, ?, ?, ?, ?, NULL, ?, '')
    `;

    db.query(sql, [
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        leiras
    ], (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbázis hiba!'
            });
        }

        res.status(201).json({
            uzenet: 'Sikeres bolygó hozzáadás!',
            id: eredmeny.insertId
        });

    });

});

app.get('/api/tipusok', (req, res) => {

    const sql = `
        SELECT *
        FROM bolygo_tipusok
    `;

    db.query(sql, (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbázis lekérdezési hiba!'
            });
        }

        res.status(200).json(eredmeny);

    });

});
