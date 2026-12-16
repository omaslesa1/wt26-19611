const express = require('express');
const app = express();

app.use(express.static('public'));

const GRESKA_VJEROVATNOCA = 0.2; // 0 = nikad greška

// Simulira različito vrijeme odgovora i povremenu grešku
function odgovori(res, podaci, minMs, maxMs) {
    const kasnjenje = minMs + Math.random() * (maxMs - minMs);
    setTimeout(function () {
        if (Math.random() < GRESKA_VJEROVATNOCA) {
            return res.status(500).json({ message: 'Greška na serveru.' });
        }
        res.json(podaci);
    }, kasnjenje);
}

app.get('/sala1', function (req, res) {
    odgovori(res, {
        naziv: 'Sala 1',
        slobodnaMjesta: Math.floor(Math.random() * 50)
    }, 300, 800);
});

app.get('/sala2', function (req, res) {
    odgovori(res, {
        naziv: 'Sala 2',
        slobodnaMjesta: Math.floor(Math.random() * 100)
    }, 500, 2500);
});

app.listen(8080, () => console.log('Server pokrenut na http://localhost:8080'));