const fs = require("fs");

// Grupe: 1 - uvlačenje, 2 - inicijalizacija, 3 - uslov, 4 - korak, 5 - tijelo petlje
// Tijelo smije sadržavati i blokove poput if (...) { ... }
const forRegex = /([ \t]*)\bfor\s*\(([^;]*);([^;]*);([^;{}]*)\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;

function forUWhile(kod) {
   return kod.replace(forRegex, function (petlja, uvlaka, init, uslov, korak, tijelo) {
      init = init.trim();
      uslov = uslov.trim() || "1"; // for (;;) je beskonačna petlja
      korak = korak.trim();

      let rezultat = "";
      if (init) rezultat += uvlaka + init + ";\n";
      rezultat += uvlaka + "while (" + uslov + ") {" + tijelo.trimEnd() + "\n";
      if (korak) rezultat += uvlaka + "    " + korak + ";\n";
      return rezultat + uvlaka + "}";
   });
}

const primjer = `#include <stdio.h>
int main() {
    int i,x;
    scanf("%d", &x);
    for (i=1; i<=10; i++) {
        printf("%d %d\\n", i, pow(x,i));
    }
    return 0;
}`;

// node zadatak4.js program.c  -> pretvara kod iz fajla
// node zadatak4.js            -> pretvara primjer iz postavke
const kod = process.argv[2] ? fs.readFileSync(process.argv[2], "utf-8") : primjer;
console.log(forUWhile(kod));