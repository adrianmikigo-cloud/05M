# 05M – Wübbe GmbH (Forst und Landschaftspflege)

Statyczna strona firmy Wübbe GmbH.

## Struktura

- `img/` – wszystkie zdjęcia i logo (katalog główny z grafikami).
- `generate.py` – generator: buduje `index.html` na podstawie plików w `img/`
  (nowe zdjęcia trafiają automatycznie do galerii).
- `style.css` – style strony.
- `index.html` – wygenerowana strona (uruchom generator po zmianach).

## Generowanie

```bash
python3 generate.py
```

Podgląd: `python3 -m http.server 8000` i otwórz http://localhost:8000.
