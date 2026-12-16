const express = require('express');
const app = express();

// Obrada oba formata: JSON i x-www-form-urlencoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRAG_MINUTA = 60; // trajanje <= prag => "kratka", inace "duga"

app.post('/procjena', function (req, res) {
    const body = req.body || {};
    const { naziv, trajanje } = body;

    if (typeof naziv !== 'string' || naziv.trim() === '') {
        return res.status(400).json({ message: 'Naziv aktivnosti je obavezan.' });
    }

    // Trajanje moze doci kao broj (JSON) ili kao string (JSON/forma)
    if (typeof trajanje !== 'number' && typeof trajanje !== 'string') {
        return res.status(400).json({ message: 'Trajanje mora biti broj.' });
    }
    const trajanjeBroj = typeof trajanje === 'string'
        ? (trajanje.trim() === '' ? NaN : Number(trajanje.trim()))
        : trajanje;

    if (!Number.isFinite(trajanjeBroj) || trajanjeBroj <= 0) {
        return res.status(400).json({
            message: 'Trajanje mora biti pozitivan i konacan broj.'
        });
    }

    // Isti izracun za oba formata
    const oznaka = trajanjeBroj <= PRAG_MINUTA ? 'kratka' : 'duga';
    res.json({ naziv: naziv.trim(), oznaka: oznaka });
});

// Neispravan JSON => 400 umjesto zadane HTML greske
app.use(function (err, req, res, next) {
    if (err && err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Neispravan JSON.' });
    }
    next(err);
});

app.listen(8080, () => console.log('Server pokrenut na http://localhost:8080'));