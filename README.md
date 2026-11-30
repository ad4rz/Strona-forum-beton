# Forum Beton – strona wizytówka

Otwórz `index.html` w przeglądarce (nie wymaga serwera ani instalacji).

## Struktura
```
index.html            – treść strony (segmenty: hero, produkty, materiał, kontakt)
css/style.css         – wygląd, animacje, dopasowanie do urządzeń (opisane sekcjami)
js/products-data.js   – DANE: produkty i telefony/e-mail  <-- tu dodajesz nowe produkty
js/products.js        – tworzy karty produktów i okno ze zdjęciami
js/main.js            – menu, nagłówek, animacja hero, pojawianie się przy przewijaniu
img/logo/             – logo (przezroczyste, wersja ciemna i jasna)
img/produkty/         – zdjęcia produktów
img/tla/              – zdjęcie faktury betonu
fonts/                – czcionka Archivo (hostowana lokalnie)
```

## Jak dodać nowy produkt
1. Wrzuć zdjęcia do `img/produkty/` (najlepiej jasne, jednolite tło; .webp lub .jpg, do ok. 1400 px).
2. W `js/products-data.js` skopiuj blok istniejącego produktu, wklej na końcu listy
   (przecinek między blokami) i zmień nazwę, opis, wymiary i ścieżki zdjęć.
3. Gotowe. Siatka sama dołoży kartę, a przy braku miejsca nowy wiersz.

## Zmiana danych kontaktowych
Telefony i e-mail: `js/products-data.js` (okno produktu, ostatnia karta)
oraz `index.html` (nagłówek, hero, sekcja Kontakt, dane dla wyszukiwarek).

## Publikacja
Wgraj cały folder na dowolny hosting statyczny (np. home.pl, nazwa.pl, Netlify, GitHub Pages).

## Pozycjonowanie lokalne (SEO)
- `index.html` (sekcja `<head>`): tytuł, opis, słowa kluczowe, `geo.region`, dane `LocalBusiness`
  z obszarem działania (Mszana Dolna, Limanowa, Nowy Targ, Kraków i okolice).
- Po wgraniu na domenę odkomentuj w `<head>` blok `canonical` / `og:url` / `og:image` i wpisz adres strony.
- Gdy będzie znany adres firmy, dopisz w danych `LocalBusiness` pola `address` i `geo`
  (to najmocniejszy sygnał lokalny) oraz załóż wizytówkę w Google Moja Firma.
- Nową miejscowość dopisz w sekcji „Gdzie działamy” (`index.html`) i w `areaServed`.
- `robots.txt` zezwala na indeksowanie całej strony.
