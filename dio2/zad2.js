// Konačna verzija: iz baze se uzimaju samo javne kolone
const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const db = new DatabaseSync(path.join(__dirname, "zad2.db"));

// Tabela se pravi iznova pri svakom pokretanju
db.exec(`
   DROP TABLE IF EXISTS prijave;
   CREATE TABLE prijave (
      id INTEGER PRIMARY KEY,
      naziv TEXT NOT NULL,
      kontakt TEXT NOT NULL,
      internaNapomena TEXT
   );
   INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
      ('Radionica robotike', 'robotika@example.com', 'Provjeriti budžet'),
      ('Turnir u šahu', 'sah@example.com', 'Kasnili s prijavom'),
      ('Izložba fotografija', 'foto@example.com', 'Prioritet za odobrenje');
`);

app.get('/', function (req, res) {
   res.sendFile(path.join(__dirname, "zad2.html"));
});

// Sve prijave, samo javna polja
app.get('/prijave', function (req, res) {
   res.json(db.prepare("SELECT id, naziv FROM prijave").all());
});

// Jedna prijava, samo javna polja
app.get('/prijave/:id', function (req, res) {
   const prijava = db.prepare("SELECT id, naziv FROM prijave WHERE id = ?").get(Number(req.params.id));
   if (!prijava) {
      res.status(404).json({ poruka: "Prijava ne postoji." });
      return;
   }
   res.json(prijava);
});

app.use(function (err, req, res, next) {
   res.status(err.status || 500).json({ poruka: "Greška pri obradi zahtjeva." });
});

app.listen(3000, function () {
   console.log("Zadatak 2: http://localhost:3000");
});
