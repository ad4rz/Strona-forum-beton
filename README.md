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

## Licencje

Czcionka Archivo jest rozpowszechniana na własnej licencji, dołączonej w `fonts/LICENSE-Archivo.txt`.

## Autor

Adrian Węglarz
