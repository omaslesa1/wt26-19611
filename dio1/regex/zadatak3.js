// Cijeli unos mora biti vrijeme od 00:00 do 23:59
const vrijemeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

// Vrijeme unutar teksta: prije i poslije je razmak ili početak/kraj teksta
const vremenaUTekstuRegex = /(?<!\S)([01]\d|2[0-3]):[0-5]\d(?!\S)/g;

document.getElementById("provjeri").addEventListener("click", function () {
   const unos = document.getElementById("vrijeme").value;
   const rezultat = document.getElementById("rezultatVrijeme");

   if (vrijemeRegex.test(unos)) {
      rezultat.textContent = "Vrijeme je ispravno.";
      rezultat.style.color = "green";
   } else {
      rezultat.textContent = "Vrijeme nije ispravno. Koristite format HH:MM (00:00 - 23:59).";
      rezultat.style.color = "red";
   }
});

document.getElementById("pronadji").addEventListener("click", function () {
   const tekst = document.getElementById("recenica").value;
   const vremena = tekst.match(vremenaUTekstuRegex) || [];
   const lista = document.getElementById("lista");

   lista.innerHTML = "";
   document.getElementById("rezultatTekst").textContent =
      vremena.length > 0 ? "Pronađena vremena:" : "Nema ispravnih vremenskih oznaka.";

   vremena.forEach(function (vrijeme) {
      const stavka = document.createElement("li");
      stavka.textContent = vrijeme;
      lista.appendChild(stavka);
   });
});