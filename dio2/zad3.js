const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const db = new DatabaseSync(path.join(__dirname, "zad3.db"));

// Za provjeru prazne tabele stavite: const pocetneStavke = [];
const pocetneStavke = [
   ["Sveska", "Papir", 40],
   ["Blok papira", "Papir", 15],
   ["Koverta", "Papir", 100],
   ["Olovka", "Pribor", 60],
   ["Gumica", "Pribor", 30],
   ["USB kabl", "Elektronika", 12]
];

// Tabela se pravi iznova pri svakom pokretanju
db.exec(`
   DROP TABLE IF EXISTS stavka;
   CREATE TABLE stavka (
      id INTEGER PRIMARY KEY,
      naziv TEXT NOT NULL,
      kategorija TEXT NOT NULL,
      kolicina INTEGER NOT NULL
   );
`);
const unos = db.prepare("INSERT INTO stavka (naziv, kategorija, kolicina) VALUES (?, ?, ?)");
pocetneStavke.forEach(function (stavka) {
   unos.run(...stavka);
});

// Grupisanje i sabiranje u JavaScriptu, bez SQL agregacijskih funkcija
function napraviPregled(stavke) {
   const kategorije = new Map();
   let ukupnaKolicina = 0;

   stavke.forEach(function (stavka) {
      if (!kategorije.has(stavka.kategorija)) {
         kategorije.set(stavka.kategorija, { kategorija: stavka.kategorija, brojStavki: 0, zbirKolicina: 0 });
      }
      const grupa = kategorije.get(stavka.kategorija);
      grupa.brojStavki++;
      grupa.zbirKolicina += stavka.kolicina;
      ukupnaKolicina += stavka.kolicina;
   });

   return {
      kategorije: Array.from(kategorije.values()),
      ukupanBrojStavki: stavke.length,
      ukupnaKolicina: ukupnaKolicina
   };
}

app.get('/pregled', function (req, res) {
   let stavke;
   try {
      // Za provjeru greške promijenite naziv tabele u upitu, npr. "stavkaX"
      stavke = db.prepare("SELECT id, naziv, kategorija, kolicina FROM stavka").all();
   } catch (err) {
      console.error(err.message);
      res.status(500).json({ poruka: "Greška prilikom izvršavanja SQL upita." });
      return;
   }

   if (stavke.length === 0) {
      res.json({ poruka: "Evidencija je prazna, nema nijedne stavke." });
      return;
   }
   res.json(napraviPregled(stavke));
});

app.listen(3000, function () {
   console.log("Zadatak 3: http://localhost:3000/pregled");
});
