// Grupa 1: tri velika slova, grupa 2: prve dvije cifre, grupa 3: posljednje dvije cifre
const oznakaRegex = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

function pronadjiOznake(tekst) {
   return tekst.match(oznakaRegex) || [];
}

// Maskira sve četiri cifre: [ABC-1234] -> [ABC-****]
function maskirajSve(tekst) {
   return tekst.replace(oznakaRegex, "[$1-****]");
}

// Maskira prve dvije cifre: [ABC-1234] -> [ABC-**34]
function maskirajPrveDvije(tekst) {
   return tekst.replace(oznakaRegex, "[$1-**$3]");
}

const biljeska = "Predmet [ABC-1234] je povezan sa [XYZ-9876], a [abc-1234], [ABCD-1234], [ABC-123] i ABC-1234 nisu ispravne oznake.";

console.log("Original:     ", biljeska);
console.log("Oznake:       ", pronadjiOznake(biljeska));
console.log("Sve cifre:    ", maskirajSve(biljeska));
console.log("Prve dvije:   ", maskirajPrveDvije(biljeska));