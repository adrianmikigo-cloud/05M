# Wübbe media inventory and selected source files

The public WordPress media REST endpoint was queried with `per_page=25` for pages 1–10, selecting `slug`, `source_url`, `media_type` and `mime_type`.

- **240 attachment records** listed (25 records on pages 1–9 and 15 on page 10).
- **237 images:** 222 JPEG and 15 PNG.
- **3 ZIP files:** two `mycollection` archives and one `fontello` archive.
- The dedicated `media_type=video` query returned an empty array.
- `wp-media-index.csv` is the combined full-library attachment URL index; `wp-media-urls.txt` is the one-URL-per-line version.
- `wp-media-page-01.json` … `wp-media-page-10.json` are selected-field snapshots of each result page; `wp-media-summary.json` has the counts.
- `image-search-inventory.csv` records the separate local image-search candidates under `/image-search/`; they are not part of the source-media archive.

## Downloaded files

The focused Scrapy run saved **122 media files (about 71 MB)** referenced by the selected 11 company pages. They are under `raw/<year>/<month>/` and their status, source URL, and page references are in `../crawl-output/media-index.csv`. The crawl intentionally did not download the other library entries or the three ZIP files. The source files are tracked in the repository because the requested deliverable includes the selected media.
