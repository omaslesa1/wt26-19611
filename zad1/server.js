const http = require('http');
const fs = require('fs');
const path = require('path');

const datoteka = path.join(__dirname, 'imenik.txt');

http.createServer(function (req, res) {
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Dozvoljena je samo GET metoda.');
  }

  fs.readFile(datoteka, function (err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ greska: 'Čitanje datoteke nije uspjelo.' }));
    }

    const imenik = data.toString('utf-8')
      .split(/\r?\n/)
      .filter(red => red.trim() !== '')
      .map(red => {
        const [ime, prezime, adresa, broj_telefona] = red.split(',').map(x => x.trim());
        return { ime, prezime, adresa, broj_telefona };
      });

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(imenik));
  });
}).listen(8080);