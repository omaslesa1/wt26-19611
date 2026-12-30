// Konačna verzija: iz baze se uzimaju samo javne kolone
const express = require("express");
const path = require("path");
const { Sequelize, DataTypes } = require("sequelize");

const app = express();
const sequelize = new Sequelize({
   dialect: "sqlite",
   storage: path.join(__dirname, "zad2.db"),
   logging: false
});

const Prijava = sequelize.define("prijave", {
   id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
   naziv: { type: DataTypes.STRING, allowNull: false },
   kontakt: { type: DataTypes.STRING, allowNull: false },
   internaNapomena: DataTypes.STRING
}, {
   freezeTableName: true,
   timestamps: false
});

app.get('/', function (req, res) {
   res.sendFile(path.join(__dirname, "zad2.html"));
});

// Sve prijave, samo javna polja (SELECT id, naziv FROM prijave)
app.get('/prijave', async function (req, res) {
   res.json(await Prijava.findAll({ attributes: ["id", "naziv"] }));
});

// Jedna prijava, samo javna polja
app.get('/prijave/:id', async function (req, res) {
   const id = Number(req.params.id);
   const prijava = Number.isSafeInteger(id) ? await Prijava.findByPk(id, { attributes: ["id", "naziv"] }) : null;
   if (!prijava) {
      res.status(404).json({ poruka: "Prijava ne postoji." });
      return;
   }
   res.json(prijava);
});

app.use(function (err, req, res, next) {
   res.status(err.status || 500).json({ poruka: "Greška pri obradi zahtjeva." });
});

async function pokreni() {
   // force: true briše i ponovo pravi tabelu, ovdje su samo testni podaci
   await sequelize.sync({ force: true });
   await Prijava.bulkCreate([
      { naziv: "Radionica robotike", kontakt: "robotika@example.com", internaNapomena: "Provjeriti budžet" },
      { naziv: "Turnir u šahu", kontakt: "sah@example.com", internaNapomena: "Kasnili s prijavom" },
      { naziv: "Izložba fotografija", kontakt: "foto@example.com", internaNapomena: "Prioritet za odobrenje" }
   ]);
   app.listen(3000, function () {
      console.log("Zadatak 2: http://localhost:3000");
   });
}

pokreni().catch(function (err) {
   console.error("Greška pri pokretanju:", err.message);
});