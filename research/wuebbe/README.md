# WÜBBE source research

**Source:** <https://wuebbe-forst.de/>  
**Collected:** 2026-12-14 (UTC)  
**Purpose:** source material for the Astro site in `wubbe/`.

## Contents

- `pages/` — normalized manual captures of the 13 WordPress pages and the one post found in the public sitemap/API. They were read with Arena's `fetch_page` tool, not produced by Firecrawl or Scrapy. Cookie-banner boilerplate, repeated navigation and the `hello-world` spam comments were omitted.
- `company-content.md` — hand-assembled selection from 11 company pages, transcribed from those manual captures; not a crawler export.
- `article-content.md` — manual record of the only WordPress post, the stock “Hello world!” placeholder, not a company article.
- `wp-pages.json`, `wp-posts.json` — compact public WordPress REST API records for pages and posts.
- `media/` — public attachment manifests, `wp-media-index.csv`, URL list, summary and the image-search inventory. These are metadata/URLs, not the original binary files.
- `scraper/` — the focused Scrapy spider, requirements and run instructions. It requests the selected 11 company-information pages and the public posts API, and downloads only same-site media files referenced by those pages/posts; it does not mirror the site or fetch unreferenced media-library files.
- `crawl-output/crawl-summary.json` — the latest Scrapy attempt status. No content files are emitted when the source could not be reached.

## Collection status and method

Firecrawl was not used. The manual page captures and the merged Markdown files above remain a fallback source; do not label them as Scrapy exports.

Scrapy was selected and implemented in `scraper/wuebbe_spider.py`. Scrapy 2.20.0 and its dependencies were installed in the ignored local `.venv`, and the spider was run on 2026-12-14. Its outbound connection to `wuebbe-forst.de` was reset before any HTTP response (including `robots.txt`); the run recorded **26 network exceptions, 0 successful HTTP responses, 0 pages, 0 posts and 0 media files**. See `crawl-output/crawl-summary.json`. Thus the Scrapy code is ready for a network environment that can reach the source, but this sandbox did **not** produce a Scrapy text export or download any originals. To use a GitHub-hosted runner instead, `scraper/` now has a separate Actions workflow that commits a successful selected text/media export to this branch and uploads a seven-day artifact. It has a 100 MiB commit safeguard. The Pages deployment workflow is limited to changes under `wubbe/`, so research-only pushes do not deploy the site.

The media API had previously been read through Arena's page-fetch tool: it listed **240 attachments — 237 images and 3 ZIP files**. Their source URLs are indexed in `media/wp-media-index.csv`; the original files are still not present. The public `media_type=video` endpoint returned no records. To keep the scope selective, Scrapy downloads only same-site media referenced by the allowlisted page/post content, saving those files under the ignored `media/raw/` directory when it can access them; it does not download the remaining media-library entries.

The existing `/image-search/` folder contains **40 JPG files (about 31 MB), 12 distinct images by content hash**. They are earlier image-search candidates, include duplicates, and are not a verified archive of the source originals.

## Source-side caveats

- The source uses slightly inconsistent names such as **Wübbe GmbH**, **Wübbe Umweltdienst GmbH**, and **Wübbe Umwelt GmbH**. Its Impressum identifies the legal entity as Wübbe GmbH; prefer that name for legal/contact content.
- The contact page says its form is inactive until Google reCAPTCHA is accepted. Do not present the Astro demo form as a functioning company form.
- Careers and contact details are point-in-time captures. Recheck them before publishing or using for recruitment.
- The source Impressum says copying text or images requires prior written approval. The user confirmed authorization to republish the text and photos; retain that project decision.

See `pages/README.md` and `scraper/README.md` for capture notes and run instructions.
