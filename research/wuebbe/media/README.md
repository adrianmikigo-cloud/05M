# Media index

The public WordPress media REST endpoint was queried with `per_page=25` for pages 1–10, selecting `slug`, `source_url`, `media_type` and `mime_type`.

- **240 attachment records** listed (10 non-empty result sets: 25 records on pages 1–9 and 15 on page 10).
- **237 images:** 222 JPEG and 15 PNG.
- **3 ZIP files:** two `mycollection` archives and one `fontello` archive.
- The dedicated `media_type=video` query returned an empty array.
- `wp-media-index.csv` is the combined attachment URL index; `wp-media-urls.txt` is the one-URL-per-line version.
- `wp-media-page-01.json` … `wp-media-page-10.json` are selected-field snapshots of each result page.
- `wp-media-summary.json` has the counts.

**Important:** the attachment binaries themselves were not fetched by a local crawler in this session. The URLs in the CSV point to the originals on the source site. `image-search-inventory.csv` records existing search-result JPGs in `/image-search/`; those are a small, duplicate-heavy candidate set and are not a substitute for downloading the 237 original image files or the three ZIPs.
