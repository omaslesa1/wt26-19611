const http = require('http');
const fs = require('fs');

const PORT = 8080;

// Kreiranje HTTP servera
const server = http.createServer((req, res) => {
    // Provjeravamo da li je GET zahtjev
    if (req.method === 'GET') {
        // Čitamo datoteku imenik.txt
        fs.readFile('imenik.txt', (err, data) => {
            if (err) {
                // U slučaju greške
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Greška pri čitanju datoteke' }));
                return;
            }

            // Konvertujemo buffer u string
            const sadrzaj = data.toString('utf-8');
            
            // Dijelimo sadržaj po redovima
            const redovi = sadrzaj.trim().split('\n');
            
            // Kreiramo niz JSON objekata
            const rezultat = redovi.map(red => {
                // Dijelimo red po zarezima
                const podaci = red.split(',');
                
                // Kreiramo JSON objekat
                return {
                    'ime': podaci[0],
                    'prezime': podaci[1],
                    'adresa': podaci[2],
                    'broj_telefona': podaci[3]
                };
            });

            // Postavljamo Content-Type header na application/json
            res.writeHead(200, { 'Content-Type': 'application/json' });
            
            // Šaljemo JSON odgovor
            res.end(JSON.stringify(rezultat));
        });
    } else {
        // Za sve ostale HTTP metode
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Metoda nije dozvoljena' }));
    }
});

// Pokrećemo server
server.listen(PORT, () => {
    console.log(`Server sluša na portu ${PORT}`);
    console.log(`Otvorite browser i idite na http://localhost:${PORT}`);
});
