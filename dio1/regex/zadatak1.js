// 1.a Brojčana vrijednost, zatim "_" i dva ili više znakova
const brojRegex = /^\d+_.{2,}$/;

// 1.b Datum u formatu dd-mm-yyyy
const datumRegex = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

console.log("1.a");
["123_ab", "5_x1!", "123_a", "abc_ab", "123ab"].forEach(function (tekst) {
   console.log(tekst, "->", brojRegex.test(tekst));
});

console.log("1.b");
["25-12-2026", "01-01-2000", "32-01-2026", "10-13-2026", "1-1-2026", "2026-12-25"].forEach(function (tekst) {
   console.log(tekst, "->", datumRegex.test(tekst));
});