# WÜBBE — strona pokazowa

Jednostronicowa, responsywna witryna zbudowana w Astro dla firmy pracującej w obszarze prac leśnych, biomasy i przygotowania terenu. Zdjęcia w `public/images/` pochodzą z materiałów przekazanych do projektu.

## Uruchomienie

```sh
npm install
npm run dev
```

Build produkcyjny (lokalny podgląd):

```sh
npm run build
npm run preview
```

Build dla GitHub Pages (z bazową ścieżką repozytorium `/05M`):

```sh
npm run build:pages
```

Wdrożenie na GitHub Pages jest skonfigurowane w repozytoryjnym workflow [`../.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml).

## Interakcje

- animowane wejście hero, delikatny paralaks, podświetlenie reagujące na kursor i pasek postępu;
- animacje sekcji uruchamiane przy przewijaniu, z obsługą `prefers-reduced-motion`;
- menu mobilne, filtrowanie galerii i podgląd zdjęć w lightboksie;
- demonstracyjny formularz kontaktowy (bez wysyłania danych — wymaga podłączenia do skrzynki lub backendu przed publikacją).
