# WÜBBE source research

**Source:** <https://wuebbe-forst.de/>  
**Collected:** 2026-12-14 (UTC)  
**Purpose:** source material for the Astro site in `wubbe/`.

## Contents

- `pages/` — normalized manual captures of the 13 WordPress pages and one post found in the public sitemap/API. These were read with Arena's `fetch_page` tool, not produced by Firecrawl or Scrapy. Cookie-banner boilerplate, repeated navigation and the `hello-world` spam comments were omitted.
- `company-content.md` and `article-content.md` — earlier hand-assembled fallback files; they are not Scrapy exports.
- `crawl-output/company-content.md` — Scrapy-extracted text from the selected company pages.
- `crawl-output/article-content.md` — Scrapy result for company posts; the stock WordPress “Hello world!” placeholder was skipped, leaving no company articles.
- `crawl-output/media-index.csv` and `media/raw/` — index and downloaded files for selected, same-site media references; the index records source URLs, download status, local paths, and the pages that use each file.
- `media/wp-media-index.csv` and `media/wp-media-page-01.json` … `wp-media-page-10.json` — metadata for the complete public attachment inventory, not a complete binary download.
- `scraper/` — focused Scrapy spider, requirements, run instructions and a GitHub Actions workflow. The crawler is limited to 11 company-information pages and the public posts API; it does not mirror the site or fetch unreferenced media-library files.
- `wp-pages.json`, `wp-posts.json`, `site-index.md` — WordPress API records and URL inventory.

## Collection method and status

No existing public GitHub repository was found that mirrored `wuebbe-forst.de`. The local sandbox could not connect directly to the source domain (26 network exceptions, 0 HTTP responses). To complete the task, the focused spider was run on a GitHub-hosted Actions runner instead. Run **49261291133** completed successfully and committed its export as `33e4733` on the current branch. The Pages deployment was not triggered.

The Scrapy summary at `crawl-output/crawl-summary.json` reports **complete**: 11/11 selected pages, 122/122 selected media files downloaded, 0 media failures, 0 network exceptions, and 135 successful HTTP responses. The downloaded media occupy about **71 MB** under `media/raw/`. Only media referenced by the selected company pages/posts was downloaded; the entire library was not mirrored.

Separately, the public WordPress media API lists **240 attachments: 237 images and 3 ZIP files**. Their URLs and metadata are in `media/wp-media-index.csv`. The spider did not download unreferenced library items or the ZIP files. The public `media_type=video` endpoint returned no records.

The sole WordPress post is the default “Hello world!” placeholder, not a company article; it was excluded from the Scrapy article export. The previous manual fallback in `article-content.md` documents it.

The separate `/image-search/` folder contains **40 JPG files (about 31 MB), 12 distinct images by content hash**. These are earlier search-result candidates with duplicates, not part of the selected Scrapy media download.

## Source-side caveats

- The source uses slightly inconsistent names such as **Wübbe GmbH**, **Wübbe Umweltdienst GmbH**, and **Wübbe Umwelt GmbH**. Its Impressum identifies the legal entity as Wübbe GmbH; prefer that name for legal/contact content.
- The contact page says its form is inactive until Google reCAPTCHA is accepted. Do not present the Astro demo form as a functioning company form.
- Careers and contact details are point-in-time captures. Recheck them before publishing or using for recruitment.
- The source Impressum says copying text or images requires prior written approval. The user confirmed authorization to republish the text and photos; retain that project decision.

See `pages/README.md`, `media/README.md` and `scraper/README.md` for further details.
