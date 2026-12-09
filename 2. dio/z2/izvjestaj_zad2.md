# Izvještaj – Laboratorijska vježba 5: Zadatak 2

## 1. Korišteni API i endpoint (The Movie DB)
* **HTTP metoda:** `GET`
* **Endpoint URL:** `https://api.themoviedb.org/3/search/movie`
* **Query parametri:** `api_key` (ključ za autentifikaciju) i `query=Interstellar` (pojam za pretragu filmova)

---

## 2. Analiza HTTP odgovora

### a) Zaglavlja odgovora (Response Headers) i njihovo značenje
* **`Content-Type: application/json;charset=utf-8`** – označava da tijelo odgovora sadrži podatke u JSON formatu kodirane pomoću UTF-8 standarda.
* **`Transfer-Encoding: chunked`** – pokazuje da server šalje odgovor u manjim dijelovima (*chunks*), jer ukupna veličina sadržaja nije bila unaprijed poznata prije početka slanja.
* **`Connection: keep-alive`** – održava TCP vezu otvorenom kako bi se mogla ponovo iskoristiti za naredne zahtjeve bez ponovnog uspostavljanja konekcije.
* **`Date: Wed, 09 Dec 2026 16:24:53 GMT`** – tačan datum i vrijeme (u GMT zoni) kada je server generisao odgovor.
* **`Cache-Control: public, max-age=15493`** – definiše pravila keširanja; odgovor smiju keširati i klijent i posrednički serveri (CDN) u trajanju od `15493` sekundi (oko 4 sata i 18 minuta).
* **`Content-Encoding: gzip`** – označava da je tijelo odgovora komprimovano pomoću `gzip` algoritma radi bržeg prenosa preko mreže.
* **`Server: openresty`** – naziv web servera/proxyja koji je obradio zahtjev (OpenResty, platforma bazirana na Nginx-u).
* **`X-Gateway-Cache-Status: HIT`** – nestandardno (*custom*) zaglavlje API gateway-a koje pokazuje da je odgovor poslužen direktno iz keša (`HIT`), bez ponovnog opterećivanja pozadinske baze.
* **`Etag: W/"b003754d475c80cedb38efaa8b206adbf49fff31b24c19ac5320110a1e0dd124"`** – slab (*Weak*, prefiks `W/`) jedinstveni identifikator verzije resursa koji služi za provjeru da li se sadržaj promijenio prilikom budućih zahtjeva.
* **`X-Az: us-east-1c`** – označava AWS zonu dostupnosti (*Availability Zone*) u kojoj se nalazi server koji je obradio zahtjev.
* **`X-Task-Id: f3a0bc63ceb843228a9d024f7c1852d4`** – interni identifikator zadatka/procesa na serveru, koristan za praćenje i dijagnostiku logova.
* **`X-Cache: Hit from cloudfront`** – pokazuje da je odgovor uspješno pronađen i vraćen iz Amazon CloudFront CDN keša.
* **`Via: 1.1 07d5eec4594a9bae53f5a0be90a3425a.cloudfront.net (CloudFront)`** – označava posrednički server (CloudFront proxy) kroz koji je odgovor prošao na putu do klijenta.
* **`X-Amz-Cf-Pop: IAD61-P9`** – identifikuje tačku prisutnosti (*Point of Presence*) Amazon CloudFront mreže koja je obradila zahtjev (regija Ashburn, Virginia – `IAD`).
* **`Alt-Svc: h3=":443"; ma=86400`** – obavještava klijenta da je isti resurs dostupan i putem novijeg **HTTP/3** protokola (`h3`) na portu `443` u narednih `86400` sekundi (24 sata).
* **`X-Amz-Cf-Id: oTgkGhyREghRy6u8burNGqCyi4jRIQMYGidcxa0tY3vx-RDBXTKGxQ==`** – jedinstveni identifikator zahtjeva unutar Amazon CloudFront sistema za potrebe praćenja (*tracking*).
* **`Age: 405`** – pokazuje koliko sekundi (`405` s) se ovaj odgovor već nalazi u kešu otkako je prvi put generisan na izvornom serveru.
* **`Vary: Origin`** – govori keš serverima da različite verzije odgovora zavise od vrijednosti `Origin` zaglavlja u zahtjevu (važno za CORS politiku).

### b) Statusni kod
* **`200 OK`** – označava da je zahtjev uspješno primljen, obrađen i da je server vratio tražene podatke u tijelu odgovora (u ovom slučaju 27 pronađenih rezultata raspoređenih na 2 stranice).

### c) Vrijeme odziva (Time)
* **34ms** – ukupno vrijeme koje je proteklo od trenutka slanja zahtjeva iz Postmana do prijema kompletnog odgovora od servera.

### d) Tip sadržaja odgovora (Content-Type)
* **`application/json;charset=utf-8`** – tijelo odgovora je u **JSON** (*JavaScript Object Notation*) formatu sa **UTF-8** kodiranjem znakova.