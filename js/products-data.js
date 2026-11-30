/* ==========================================================================
   DANE FIRMY I PRODUKTÓW
   ==========================================================================
   To jedyny plik, który edytujesz, żeby zmienić produkty na stronie.

   JAK DODAĆ NOWY PRODUKT
   1. Wrzuć zdjęcia do folderu  img/produkty/  (najlepiej .webp lub .jpg,
      do ok. 1400 px szerokości; im jaśniejsze, jednolite tło, tym lepiej –
      strona "wtapia" białe tło zdjęcia w kolor panelu).
   2. Skopiuj jeden z bloków { ... } poniżej, wklej go na końcu listy
      (pamiętaj o przecinku między blokami) i zmień dane.
   3. Gotowe – karta pojawi się w siatce sama, a siatka dołoży kolejny
      wiersz, gdy zabraknie miejsca. Nic nie trzeba zmieniać w HTML ani CSS.

   POLA PRODUKTU
   id           – unikalna nazwa (małe litery, bez spacji)
   name         – nazwa widoczna na karcie
   size         – wymiary w jednej linii, np. "30 × 100 × 50 cm" (opcjonalne)
   description  – krótki opis na karcie i w oknie produktu
   specs        – tabela w oknie produktu: [["Nazwa", "Wartość"], ...] (opcjonalne)
   images       – lista zdjęć; pierwsze jest główne, drugie pojawia się po
                  najechaniu kursorem; wszystkie trafiają do galerii w oknie.
                  Każde zdjęcie: { src: "ścieżka", alt: "opis dla czytników ekranu" }
   ========================================================================== */

/* Dane kontaktowe używane w oknie produktu i w ostatniej karcie */
window.FORUM_CONTACT = {
  phones: [
    { label: "664 781 445", href: "+48664781445" },
    { label: "604 730 154", href: "+48604730154" }
  ],
  email: "forumdonice@gmail.com"
};

/* Lista produktów (kolejność = kolejność na stronie) */
window.FORUM_PRODUCTS = [
  {
    id: "donica-30x100x50",
    name: "Donica betonowa",
    size: "30 × 100 × 50 cm",
    description: "Prostokątna donica z surowego betonu. Wytrzymała i odporna na warunki atmosferyczne – do ogrodu, na taras i do wnętrz.",
    specs: [
      ["Szerokość", "30 cm"],
      ["Długość", "100 cm"],
      ["Wysokość", "50 cm"],
      ["Materiał", "beton"]
    ],
    images: [
      { src: "img/produkty/donica-glowna.webp",      alt: "Betonowa donica 30 × 100 × 50 cm, widok z ukosa" },
      { src: "img/produkty/donica-dwie.webp",        alt: "Dwie betonowe donice ustawione jedna za drugą" },
      { src: "img/produkty/donica-widok-przod.webp", alt: "Betonowa donica widziana z przodu" },
      { src: "img/produkty/donica-widok-gora.webp",  alt: "Wnętrze betonowej donicy widziane z góry" }
    ]
  },
  {
    id: "stolik-ogrodowy",
    name: "Stolik ogrodowy",
    description: "Betonowa podstawa i blat z naturalnego drewna. Do ogrodu i na taras.",
    specs: [
      ["Podstawa", "beton"],
      ["Blat", "naturalne drewno"],
      ["Wymiary", "zapytaj o szczegóły"]
    ],
    images: [
      { src: "img/produkty/stolik-ogrodowy.webp", alt: "Stolik ogrodowy z betonową podstawą i drewnianym blatem" }
    ]
  }

  /* ,{ NOWY PRODUKT – skopiuj blok powyżej i wstaw tutaj } */
];
