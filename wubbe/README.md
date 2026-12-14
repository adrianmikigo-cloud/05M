# Wübbe GmbH — Astro-Seite

Eine deutschsprachige, responsive Website mit Astro 7.4.1. Die redaktionellen Inhalte basieren auf den ausgewählten Unternehmensseiten im Crawl unter `../research/wuebbe/`; die Oberfläche und das Asset-Verzeichnis sind bewusst kein vollständiger Website-Mirror.

## Inhalte und Aufbau

- `src/data/site-content.js` — Leistungstexte, drei Praxisbeispiele, Zertifizierungen, Karriereprofile und Galerieeinträge.
- `src/components/` — gemeinsame Kopf- und Fußzeile, Praxisbeispiele und barrierearmer Vorher-Nachher-Vergleich.
- `src/pages/index.astro` — Unternehmensseite mit Leistungen, Geschichte, Praxisbeispielen, Qualifikationen, Karriere, Bildergalerie und direktem Kontakt.
- `src/pages/impressum.astro` — Impressum aus den erfassten Unternehmensangaben.
- `public/images/brand/` — ausgewähltes Wübbe-Markenzeichen.
- `public/images/hero/` — Titelbild aus dem Über-uns-Bereich.
- `public/images/services/` — je ein passendes Motiv für die Leistungsbereiche.
- `public/images/company/` — Logistik- und Zertifizierungsbilder.
- `public/images/projects/` — kuratierte Arbeitseinblicke, gefiltert nach Tätigkeitsbereich.
- `public/images/comparisons/` — ausgewähltes Vorher-Nachher-Bildpaar zur Gehölzpflege.
- `public/images/contact/` — Bild für den Kontaktabschluss.

Die Website verwendet nur ausgewählte, optimierte Medien aus `research/wuebbe/media/raw/`; die übrigen Crawl-Dateien bleiben im Research-Archiv. Beispiele für die Zuordnung:

| Website-Datei | Quelldatei aus dem Crawl |
| --- | --- |
| `images/brand/wuebbe-mark.png` | `Wuebbe-GmbH-Forst-und-Landschaftspflege-294x300.png` |
| `images/hero/forest-work.jpg` | `Titelbild.jpg` |
| `images/services/tree-care.jpg` | `DSC_6076-1030x685.jpg` |
| `images/services/forestry.jpg` | `IMG-20221026-WA0053-1030x773.jpg` |
| `images/services/biomass.jpg` | `IMG-20200612-WA0062-1030x773.jpg` |
| `images/services/landscape-care.jpg` | `IMG-20210103-WA0002-1030x773.jpg` |
| `images/services/water-maintenance.jpg` | `IMG_0207-1030x769.jpg` |
| `images/services/landscape-construction.jpg` | `IMG-20221104-WA0036-1030x773.jpg` |
| `images/services/agriculture.jpg` | `IMG-20210620-WA0015-1030x773.jpg` |
| `images/company/logistics-yard.jpg` | `IMG-20200709-WA0092-1030x773.jpg` |
| `images/company/certifications.png` | `zertifizierungen-Wuebbe-GmbH.png` |
| `images/projects/forest-residues.jpg` | `IMG-20220303-WA0053-1030x579.jpg` |
| `images/projects/log-yard.jpg` | `ZugHackerFlensburg-1030x774.jpg` |
| `images/projects/logistics-unloading.jpg` | `IMG-20220823-WA0101-1030x773.jpg` |
| `images/projects/roadside-care.jpg` | `IMG-20221113-WA0003-1030x685.jpg` |
| `images/projects/biomass-processing.jpg` | `IMG-20230214-WA0062-1030x579.jpg` |
| `images/projects/field-maintenance.jpg` | `IMG-20210620-WA0016-1030x773.jpg` |
| `images/projects/forest-road.jpg` | `IMG-20221104-WA0035-1030x773.jpg` |
| `images/projects/ditch-maintenance.jpg` | `IMG_0208-1030x769.jpg` |
| `images/comparisons/tree-care-before.jpg` | `vorher-1030x773.jpg` |
| `images/comparisons/tree-care-after.jpg` | `nachher-1030x773.jpg` |
| `images/contact/woodland-work.jpg` | `Titelbild-3-1500x430.jpg` |

Der Vorher-Nachher-Regler funktioniert per Maus, Touch und Tastatur; der native Slider meldet seinen aktuellen Stand für Screenreader. In der vergrößerten Galerie gibt es Vor-/Zurück-Schaltflächen, Pfeiltasten und Wischgesten. Bewegungen bleiben mit `prefers-reduced-motion` reduziert.

Die Karriereübersicht kennzeichnet die Stellen als Profile aus der erfassten Unternehmensdarstellung und verweist für die aktuelle Verfügbarkeit auf direkten Kontakt. Es gibt kein funktionsloses Demo-Formular; Telefonnummer und E-Mail sind direkt verlinkt.

## Lokal starten

```sh
npm ci
npm run dev
```

Lokaler Produktionsbuild und Vorschau:

```sh
npm run build
npm run preview
```

Build für GitHub Pages:

```sh
npm run build:pages
```

Der Pages-Build verwendet die Basis `/05M/wubbe`, legt die Website unter `dist/wubbe/` ab und erzeugt im Root-Verzeichnis eine Weiterleitung. Der Workflow liegt in [`../.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml).

## Veröffentlichte Seite

`https://adrianmikigo-cloud.github.io/05M/wubbe/`
