# Kociewie Live — kalendarz wydarzeń regionu

Nowa, w pełni animowana strona wydarzeń w regionie Kociewia, zbudowana w frameworku **Astro** (v6).
Bazuje na schemacie i danych referencyjnej strony: https://adrianmikigo-cloud.github.io/01/www32/prosty.html

## Uruchomienie

```bash
npm install
npm run dev      # serwer deweloperski (http://localhost:4321/05M/)
npm run build    # statyczny build do katalogu dist/
npm run preview  # podgląd builda
```

## Struktura

```
src/
  components/     # widoki: hero, ticker, statystyki, miasta, galeria zdjęć,
                  #         siatka wydarzeń, karty, zapowiedzi, newsletter, stopka, modal
  data/events.ts  # dane wydarzeń i zapowiedzi (źródło: kociewie24.eu,
                  #         CKiS Tczew, SCK Starogard, Izba Regionalna Ziemi Świeckiej)
  scripts/        # vanilla JS: odsłony, filtrowanie, animacje (bez frameworków)
  styles/global.css
  styles/global.css
pages/index.astro
```

## Efekty animacji

- Aurora tło z dryfującymi orbami + particle canvas w hero.
- Marquee (ticker) z zapowiedziami pod hero.
- Liczniki animowane, odsłony elementów przy scrollu (IntersectionObserver).
- Galeria „Kociewie w kadrach” z rzeczywistymi zdjęciami regionu (Wikimedia
  Commons, licencje CC BY-SA; linki do źródła w podpisach).
- Karty wydarzeń: opcjonalne zdjęcie (poster lub kadr miejsca) z ciemnym
  gradientem pod datą i kategorią; bez zdjęcia — animowany plakat gradientowy.
  Trzy warianty widoku (kafelki / kompakt / lista), filtr po kategorii,
  miasto i wyszukiwaniu (z normalizacją polskich znaków).
- Modal szczegółów wydarzenia z animacją wejścia i generowaniem pliku `.ics`
  („Dodaj do kalendarza”).
- Formularz newslettera z walidacją i animowanym potwierdzeniem.
- Wsparcie `prefers-reduced-motion`.

## Dane

Lista wydarzeń jest statyczna (w `src/data/events.ts`) i opiera się na
informacjach z kociewie24.eu oraz stron organizatorów. Każde wydarzenie
zawiera link do źródła.

## Wdrożenie

GitHub Pages (repo `adrianmikigo-cloud/05M`) — build do katalogu `dist/`.
Skonfigurowano `base: '/05M/'` w `astro.config.mjs`, tak aby ścieżki
zasobów działały pod adresem https://adrianmikigo-cloud.github.io/05M/.

Deploy odbywa się przez GitHub Actions (`.github/workflows/pages.yml`):
na push do gałęzi `arena/72f653ac-05m` workflow buduje stronę i publikuje
katalog `dist/` jako artefakt Pages. Weryfikacja deployu: `gh run watch`.

Uwaga: repo ma ograniczenie polityki gałęzi dla środowiska `github-pages`
(publish tylko z wybranych gałęzi), dlatego workflow nie deklaruje tego
środowiska — publikacja odbywa się bezpośrednio przez API Pages.
