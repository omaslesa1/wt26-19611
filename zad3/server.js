const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const datoteka = path.join(__dirname, 'katalog.csv');

function escapeXml(vrijednost) {
  return String(vrijednost)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function posaljiXml(res, status, podaci) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<provjera>\n';
  for (const kljuc in podaci) {
    xml += `  <${kljuc}>${escapeXml(podaci[kljuc])}</${kljuc}>\n`;
  }
  xml += '</provjera>';
  res.writeHead(status, { 'Content-Type': 'application/xml; charset=utf-8' });
  res.end(xml);
}

http.createServer(function (req, res) {
  const adresa = new url.URL(req.url, 'http://localhost');

  if (adresa.pathname !== '/provjera') {
    return posaljiXml(res, 404, { poruka: 'Ruta ne postoji.' });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return posaljiXml(res, 405, { poruka: 'Dozvoljena je samo POST metoda.' });
  }

  let tijelo = '';
  req.setEncoding('utf8');
  req.on('data', function (dio) {
    tijelo += dio;
  });

  req.on('end', function () {
    const parametri = new url.URLSearchParams(tijelo);
    const sifra = (parametri.get('sifra') || '').trim();
    const kolicina = (parametri.get('kolicina') || '').trim();

    if (sifra === '') {
      return posaljiXml(res, 400, { poruka: 'Šifra je obavezna.' });
    }
    if (!/^\d+$/.test(kolicina) || Number(kolicina) <= 0) {
      return posaljiXml(res, 400, { poruka: 'Količina mora biti pozitivan cijeli broj.' });
    }

    fs.readFile(datoteka, function (err, data) {
      if (err) {
        return posaljiXml(res, 500, { poruka: 'Greška pri čitanju kataloga.' });
      }

      const artikal = data.toString('utf-8').trim().split(/\r?\n/).slice(1)
        .map(red => red.split(','))
        .find(kolone => kolone[0] === sifra);

      if (!artikal) {
        return posaljiXml(res, 404, { sifra: sifra, poruka: 'Nepoznata šifra.' });
      }

      const dostupno = Number(artikal[2]);
      const moze = Number(kolicina) <= dostupno;
     
      posaljiXml(res, moze ? 200 : 409, {
        sifra: sifra,
        trazeno: Number(kolicina),
        dostupno: dostupno,
        poruka: moze ? 'Artikal se može izdati.' : 'Nedovoljna količina.'
      });
    });
  });
}).listen(8080);