const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
app.use(express.json());

// Baza se čuva u fajlu zad1.db
const db = new DatabaseSync(path.join(__dirname, "zad1.db"));
db.exec(`CREATE TABLE IF NOT EXISTS artikal (
   id INTEGER PRIMARY KEY,
   naziv TEXT NOT NULL,
   kolicina INTEGER NOT NULL CHECK (kolicina >= 0)
)`);

// Početni podaci se upisuju samo ako je tabela prazna
if (db.prepare("SELECT id FROM artikal LIMIT 1").get() === undefined) {
   db.exec(`INSERT INTO artikal (naziv, kolicina) VALUES
      ('Tastatura', 10),
      ('Miš', 25),
      ('Monitor', 4),
      ('Slušalice', 0)`);
}

app.get('/', function (req, res) {
   res.sendFile(path.join(__dirname, "zad1.html"));
});

// Trenutna količina odabranog artikla
app.get('/artikal/:id', function (req, res) {
   const artikal = db.prepare("SELECT id, naziv, kolicina FROM artikal WHERE id = ?").get(Number(req.params.id));
   if (!artikal) {
      res.status(404).json({ poruka: "Artikal ne postoji." });
      return;
   }
   res.json(artikal);
});

app.post('/izdaj', function (req, res) {
   const { id, kolicina } = req.body || {};

   if (!Number.isSafeInteger(id)) {
      res.status(400).json({ poruka: "Identifikator artikla mora biti cijeli broj." });
      return;
   }
   if (!Number.isSafeInteger(kolicina) || kolicina <= 0) {
      res.status(400).json({ poruka: "Količina mora biti pozitivan cijeli broj." });
      return;
   }

   const dohvati = db.prepare("SELECT id, naziv, kolicina FROM artikal WHERE id = ?");
   if (!dohvati.get(id)) {
      res.status(404).json({ poruka: "Artikal ne postoji." });
      return;
   }

   // Provjera stanja i umanjenje su u istom upitu, pa količina ne može
   // postati negativna ni kada više zahtjeva stigne istovremeno
   const rezultat = db.prepare(
      "UPDATE artikal SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?"
   ).run(kolicina, id, kolicina);

   const artikal = dohvati.get(id);
   if (rezultat.changes === 0) {
      res.status(409).json({ poruka: "Nema dovoljno na zalihama. Dostupno: " + artikal.kolicina + "." });
      return;
   }

   // Do ovdje se dolazi tek kada je upis u bazu završen
   res.json({ poruka: "Artikal je uspješno izdat.", artikal: artikal });
});

// Neispravan JSON ili greška u bazi
app.use(function (err, req, res, next) {
   if (err.status) {
      res.status(err.status).json({ poruka: "Zahtjev nije ispravan." });
      return;
   }
   res.status(500).json({ poruka: "Greška pri radu s bazom podataka." });
});

app.listen(3000, function () {
   console.log("Zadatak 1: http://localhost:3000");
});
