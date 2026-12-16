const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// Omogucava citanje podataka poslanih iz HTML forme
app.use(express.urlencoded({ extended: true }));

const FAJL = path.join(__dirname, 'imenik.txt');

function escapeHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

app.post('/', function (req, res) {
    let tijelo = req.body;
    // zarez i novi red bi pokvarili format zapisa
    const ocisti = (v) => String(v || '').replace(/[,\r\n]/g, ' ').trim();
    let novaLinija = [
        ocisti(tijelo.ime),
        ocisti(tijelo.prezime),
        ocisti(tijelo.adresa),
        ocisti(tijelo.broj_telefona)
    ].join(',');

    fs.appendFile(FAJL, novaLinija + '\r\n', function (err) {
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }

        fs.readFile(FAJL, 'utf8', function (err, podaci) {
            if (err) {
                res.status(500).send('Citanje imenika nije uspjelo.');
                return;
            }

            const redovi = podaci.split(/\r?\n/).filter((l) => l.trim() !== '');
            let tabela = '<table border="1" cellpadding="5">' +
                '<tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>';
            for (const red of redovi) {
                const polja = red.split(',');
                tabela += '<tr>' +
                    polja.map((p) => '<td>' + escapeHtml(p) + '</td>').join('') +
                    '</tr>';
            }
            tabela += '</table>';

            res.send('<!DOCTYPE html><html lang="bs"><head><meta charset="UTF-8">' +
                '<title>Imenik</title></head><body><h1>Imenik</h1>' + tabela +
                '<br><a href="/unos">Novi unos</a></body></html>');
        });
    });
});

app.listen(8080, () => console.log('Server pokrenut na http://localhost:8080'));