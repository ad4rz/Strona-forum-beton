# Forum Beton – strona wizytówka

Statyczna strona wizytówka firmy produkującej betonowe donice i elementy ogrodowe (Małopolska). Bez frameworków, bez procesu budowania i bez zależności zewnętrznych: wystarczy HTML, CSS i JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)

## Funkcje

- **Sekcje strony** – hero, produkty, surowa faktura betonu, obszar działania, kontakt.
- **Produkty z jednego pliku danych** – karty generują się z `js/products-data.js`; dodanie produktu nie wymaga zmian w HTML ani CSS.
- **Okno produktu** – natywny element `<dialog>` z galerią zdjęć, miniaturami, tabelą parametrów i przyciskami „Zadzwoń” oraz „Napisz e-mail”. Po najechaniu na kartę pojawia się drugie zdjęcie produktu.
- **Animacje** – sekwencja wejścia w hero z odliczaniem wymiarów, pojawianie się elementów przy przewijaniu, paralaksa zdjęcia betonu, pasek postępu przewijania. Respektuje `prefers-reduced-motion`.
- **Responsywność** – układ dopasowany do telefonów (w tym ekrany z „notchem”, `viewport-fit=cover`), menu mobilne, siatka produktów sama dokłada wiersze.
- **Działa bez JavaScriptu** – animowane elementy są ukrywane tylko wtedy, gdy skrypty faktycznie działają, więc cała treść pozostaje widoczna.
- **SEO lokalne** – dane strukturalne `LocalBusiness` (Schema.org), znaczniki `geo.*`, Open Graph i Twitter Card, `robots.txt`, opisy zdjęć (`alt`) i semantyczny HTML.
- **Wydajność i prywatność** – czcionka Archivo hostowana lokalnie (bez zapytań do Google Fonts), zdjęcia w WebP, preload kluczowych zasobów.

## Uruchomienie

Strona nie wymaga serwera ani instalacji. Otwórz `index.html` w przeglądarce.

Aby sprawdzić ją w warunkach zbliżonych do produkcyjnych, możesz uruchomić prosty serwer lokalny:

```bash
python -m http.server 8000   # następnie: http://localhost:8000
```

## Struktura projektu

```
.
├── index.html              # treść strony (hero, produkty, materiał, obszar, kontakt)
├── css/
│   └── style.css           # wygląd, animacje i dopasowanie do urządzeń (opisane sekcjami)
├── js/
│   ├── products-data.js    # DANE: produkty oraz telefony i e-mail  ← tu dodajesz produkty
│   ├── products.js         # tworzy karty produktów i okno ze zdjęciami
│   └── main.js             # menu, nagłówek, animacja hero, efekty przy przewijaniu
├── img/
│   ├── logo/               # logo (wersja ciemna i jasna, przezroczyste)
│   ├── produkty/           # zdjęcia produktów
│   ├── tla/                # zdjęcie faktury betonu
│   └── favicon.svg
├── fonts/                  # czcionka Archivo (wraz z licencją)
└── robots.txt
```

## Jak dodać produkt

1. Wrzuć zdjęcia do `img/produkty/`. Najlepiej WebP lub JPG, do ok. 1400 px szerokości, na jasnym, jednolitym tle (strona wtapia je w kolor panelu).
2. W `js/products-data.js` skopiuj blok istniejącego produktu na koniec listy `FORUM_PRODUCTS` (pamiętaj o przecinku) i zmień dane:

```js
{
  id: "donica-30x100x50",              // unikalny, małe litery, bez spacji
  name: "Donica betonowa",
  size: "30 × 100 × 50 cm",            // opcjonalne
  description: "Krótki opis produktu.",
  specs: [["Materiał", "beton"]],      // opcjonalne: tabela w oknie produktu
  images: [                            // pierwsze = główne, drugie = po najechaniu
    { src: "img/produkty/donica-glowna.webp", alt: "Opis dla czytników ekranu" }
  ]
}
```

3. Gotowe – karta pojawi się w siatce automatycznie.

## Zmiana danych kontaktowych

- Telefony i e-mail w oknie produktu oraz w ostatniej karcie: `js/products-data.js` (`FORUM_CONTACT`).
- Nagłówek, hero, sekcja Kontakt i dane dla wyszukiwarek: `index.html`.

## Publikacja

Wgraj cały folder na dowolny hosting statyczny (np. home.pl, nazwa.pl, Netlify, GitHub Pages). Po wdrożeniu na domenę:

1. W `<head>` pliku `index.html` odkomentuj blok `canonical` / `og:url` / `og:image` i wpisz pełny adres strony (z `https://`).
2. Gdy będzie znany adres firmy, dopisz w danych `LocalBusiness` pola `address` i `geo` oraz załóż wizytówkę w Google Moja Firma. To najmocniejszy sygnał dla lokalnego SEO.
3. Nową miejscowość dopisz w sekcji „Gdzie działamy” (`index.html`) i w `areaServed`.

## Licencje

Czcionka Archivo jest rozpowszechniana na własnej licencji, dołączonej w `fonts/LICENSE-Archivo.txt`.

## Autor

Adrian Węglarz
