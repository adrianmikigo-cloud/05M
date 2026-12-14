# Focused Wübbe Scrapy export

This small Scrapy spider is deliberately **not a site mirror**. It requests only the 11 company-information URLs listed in `wuebbe_spider.py` and the public WordPress posts API. It downloads same-site files referenced by those selected pages/posts; it does **not** download the entire 240-item WordPress media library. It does not follow arbitrary links, save HTML/CSS/JavaScript, crawl comments, or include legal/privacy pages in the editorial export.

## Run

From the repository root:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r research/wuebbe/scraper/requirements.txt
.venv/bin/scrapy runspider research/wuebbe/scraper/wuebbe_spider.py
```

The spider requires Python 3.10+ and Scrapy 2.20 or newer, obeys `robots.txt`, uses a 0.5-second per-domain delay, caps per-domain concurrency at two, enables AutoThrottle, and retries failed requests at most once. The implementation is in `wuebbe_spider.py`; no site-wide link-following rule is configured. Responsive images are reduced to their largest declared candidate where possible; a gallery link to a same-site full-size file takes precedence over its thumbnail. A separate branch-scoped GitHub Actions workflow runs this spider on scraper changes, commits a successful text/index/media export to the current branch, and also uploads a seven-day artifact. A 100 MiB safeguard prevents oversized result commits. Research-only pushes do not trigger the Astro Pages deployment.

## Output

Successful runs write:

- `research/wuebbe/crawl-output/company-content.md` — selected page text and media references;
- `research/wuebbe/crawl-output/article-content.md` — published WordPress posts, if any (the stock `hello-world` placeholder is skipped);
- `research/wuebbe/crawl-output/media-index.csv` — only media referenced by the selected pages/posts, with per-file download status and paths;
- `research/wuebbe/crawl-output/crawl-summary.json` — scope and completeness counts;
- selected downloaded media under `research/wuebbe/media/raw/<year>/<month>/...`, retaining source upload filenames.

Only the downloaded binary media directory is ignored by Git; the Markdown and indexes remain reviewable source files. The existing `pages/`, `company-content.md`, and `article-content.md` in the parent directory are earlier manual captures and are **not** presented as Scrapy output. The full public attachment inventory collected earlier remains in `../media/wp-media-index.csv`; the spider does not download unreferenced library entries. Review generated text and the media index before using anything in the Astro site.

Network reachability, broken/missing assets, or robots rules can still make a run incomplete. Check `crawl-output/crawl-summary.json`, `media-index.csv`, and Scrapy's log rather than assuming a complete download.

## Latest sandbox run

The spider was exercised on 2026-12-14 with Scrapy 2.20.0. Direct connections to `wuebbe-forst.de` were reset before any HTTP response; with `robots.txt` enforcement enabled, the run recorded **zero** successful HTTP responses or source items, so no Scrapy text export or original binary media was produced here. The summary at `../crawl-output/crawl-summary.json` records the attempt. Run the command above in an environment that can reach the source domain to collect the selected materials.
