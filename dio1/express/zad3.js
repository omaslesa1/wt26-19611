const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const kategorije = ["Sport", "Kultura", "Edukacija", "Volontiranje"];

app.use(bodyParser.json());
app.use(session({
   secret: 'neka tajna sifra',
   resave: true,
   saveUninitialized: true
}));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Stranica s formom
app.get('/', function (req, res) {
   res.render("nacrt", { kategorije: kategorije });
});

// Vraća nacrt iz trenutne sesije
app.get('/nacrt', function (req, res) {
   if (req.session.nacrt == null) {
      res.json({ postoji: false, poruka: "Nema sačuvanih podataka." });
      return;
   }
   res.json({ postoji: true, nacrt: req.session.nacrt });
});

// Provjerava podatke i čuva nacrt u sesiji
app.post('/nacrt', function (req, res) {
   const podaci = req.body || {};

   if (typeof podaci.naslov !== "string" || typeof podaci.opis !== "string") {
      res.status(400).json({ poruka: "Naslov i opis moraju biti tekst." });
      return;
   }
   if (!kategorije.includes(podaci.kategorija)) {
      res.status(400).json({ poruka: "Odabrana kategorija nije ispravna." });
      return;
   }

   req.session.nacrt = {
      naslov: podaci.naslov,
      opis: podaci.opis,
      kategorija: podaci.kategorija
   };
   res.json({ poruka: "Nacrt je uspješno sačuvan." });
});

// Briše samo nacrt, a ostatak sesije ostaje
app.delete('/nacrt', function (req, res) {
   delete req.session.nacrt;
   res.json({ poruka: "Nacrt je obrisan." });
});

// Neispravan JSON u tijelu zahtjeva
app.use(function (err, req, res, next) {
   res.status(err.status || 500).json({ poruka: "Greška pri obradi zahtjeva." });
});

app.listen(3000);
//http://localhost:3000