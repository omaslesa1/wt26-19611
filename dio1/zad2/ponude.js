const express = require('express');
const app = express();

const ponude = [
    { id: 1, naziv: 'Osnovni paket', cijena: 49.9 },
    { id: 2, naziv: 'Standardni paket', cijena: 89.5 },
    { id: 3, naziv: 'Premium paket', cijena: 149 },
    { id: 4, naziv: 'Poslovni paket', cijena: 299.99 }
];

// Staticka ruta MORA biti registrovana prije parametarske rute.
// Express provjerava rute redom i koristi prvu koja se poklopi.
app.get('/ponude/izvjestaj', function (req, res) {
    const ukupnaVrijednost = ponude.reduce((suma, p) => suma + p.cijena, 0);
    res.json({
        ukupanBrojPonuda: ponude.length,
        ukupnaVrijednost: Math.round(ukupnaVrijednost * 100) / 100
    });
});

app.get('/ponude/:id', function (req, res) {
    const id = Number(req.params.id);
    const ponuda = ponude.find((p) => p.id === id);
    if (!ponuda) {
        return res.status(404).json({ message: 'Ponuda nije pronadjena.' });
    }
    res.json(ponuda);
});

app.listen(8080, () => console.log('Server pokrenut na http://localhost:8080'));