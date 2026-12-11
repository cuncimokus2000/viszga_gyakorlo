require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ uzenet: 'Rock zenekarok API mukodik.' });
});

app.use('/api/zenekarok', require('./routes/zenekarok'));
app.use('/api/stilusok', require('./routes/stilusok'));

// Ismeretlen vegpont kezelese
app.use((req, res) => {
    res.status(404).json({ uzenet: 'A kert vegpont nem talalhato.' });
});

// Szerver inditasa es adatbazis-kapcsolat ellenorzese
async function startServer() {
    try {
        const connection = await db.getConnection();
        console.log('Sikeres MySQL adatbazis-kapcsolat.');
        connection.release();

        app.listen(PORT, () => {
            console.log(`A szerver elindult: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Nem sikerult csatlakozni az adatbazishoz:', error.message);
        process.exit(1);
    }
}

startServer();
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ uzenet: 'Rock zenekarok API mukodik.' });
});

app.use('/api/zenekarok', require('./routes/zenekarok'));
app.use('/api/stilusok', require('./routes/stilusok'));

// Ismeretlen vegpont kezelese
app.use((req, res) => {
    res.status(404).json({ uzenet: 'A kert vegpont nem talalhato.' });
});

// Szerver inditasa es adatbazis-kapcsolat ellenorzese
async function startServer() {
    try {
        const connection = await db.getConnection();
        console.log('Sikeres MySQL adatbazis-kapcsolat.');
        connection.release();

        app.listen(PORT, () => {
            console.log(`A szerver elindult: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Nem sikerult csatlakozni az adatbazishoz:', error.message);
        process.exit(1);
    }
}

startServer();
