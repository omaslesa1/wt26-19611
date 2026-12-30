const forma = document.getElementById("forma");
const naslov = document.getElementById("naslov");
const opis = document.getElementById("opis");
const kategorija = document.getElementById("kategorija");
const poruka = document.getElementById("poruka");

function prikaziPoruku(tekst, greska) {
   poruka.textContent = tekst;
   poruka.style.color = greska ? "red" : "green";
}

// Šalje asinhroni zahtjev na /nacrt i poziva callback(greska, odgovor)
function posaljiZahtjev(metoda, podaci, callback) {
   const ajax = new XMLHttpRequest();
   ajax.onreadystatechange = function () {
      if (ajax.readyState !== 4) return;
      let odgovor;
      try {
         odgovor = JSON.parse(ajax.responseText);
      } catch (e) {
         odgovor = { poruka: "Server nije dostupan." };
      }
      callback(ajax.status !== 200, odgovor);
   };
   ajax.open(metoda, "/nacrt", true);
   if (podaci) {
      ajax.setRequestHeader("Content-Type", "application/json");
      ajax.send(JSON.stringify(podaci));
   } else {
      ajax.send();
   }
}

// Čuvanje nacrta
forma.addEventListener("submit", function (event) {
   event.preventDefault(); // stranica se ne učitava ponovo
   const podaci = {
      naslov: naslov.value,
      opis: opis.value,
      kategorija: kategorija.value
   };
   posaljiZahtjev("POST", podaci, function (greska, odgovor) {
      prikaziPoruku(odgovor.poruka, greska);
   });
});

// Brisanje nacrta
document.getElementById("obrisi").addEventListener("click", function () {
   posaljiZahtjev("DELETE", null, function (greska, odgovor) {
      if (!greska) forma.reset();
      prikaziPoruku(odgovor.poruka, greska);
   });
});

// Automatsko učitavanje nacrta pri otvaranju stranice
posaljiZahtjev("GET", null, function (greska, odgovor) {
   if (greska) {
      prikaziPoruku(odgovor.poruka, true);
   } else if (odgovor.postoji) {
      naslov.value = odgovor.nacrt.naslov;
      opis.value = odgovor.nacrt.opis;
      kategorija.value = odgovor.nacrt.kategorija;
      prikaziPoruku("Učitan je prethodno sačuvani nacrt.", false);
   } else {
      prikaziPoruku(odgovor.poruka, false);
   }
});