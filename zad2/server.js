const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const datoteka = path.join(__dirname, 'podaci.csv');

function posalji(res, status, tip, tijelo) {
  res.writeHead(status, { 'Content-Type': tip + '; charset=utf-8' });
  res.end(tijelo);
}

http.createServer(function (req, res) {
  const adresa = new url.URL(req.url, 'http://localhost');

  if (adresa.pathname !== '/sazetak') {
    return posalji(res, 404, 'text/plain', 'Ruta ne postoji.');
  }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return posalji(res, 405, 'text/plain', 'Dozvoljena je samo GET metoda.');
  }

  const format = adresa.searchParams.has('format') ? adresa.searchParams.get('format') : 'json';

  if (format !== 'json' && format !== 'xml') {
    return posalji(res, 400, 'text/plain', 'Nepodržan format. Dozvoljeni su json i xml.');
  }

  fs.readFile(datoteka, function (err, data) {
    if (err) {
      return posalji(res, 500, 'text/plain', 'Čitanje datoteke nije uspjelo.');
    }

    const redovi = data.toString('utf-8').trim().split(/\r?\n/).slice(1);
    const sazetak = { broj_predmeta: redovi.length, ukupno_sati: 0, ukupno_zadataka: 0 };

    for (const red of redovi) {
      const kolone = red.split(',');
      sazetak.ukupno_sati += Number(kolone[1]);
      sazetak.ukupno_zadataka += Number(kolone[2]);
    }

    if (format === 'json') {
      return posalji(res, 200, 'application/json', JSON.stringify(sazetak));
    }

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<sazetak>\n';
    for (const kljuc in sazetak) {
      xml += `  <${kljuc}>${sazetak[kljuc]}</${kljuc}>\n`;
    }
    xml += '</sazetak>';
    posalji(res, 200, 'application/xml', xml);
  });
}).listen(8080);
