"""Focused Scrapy export for Wübbe pages and the media referenced by them.

This intentionally does not mirror the website or follow arbitrary links. It:
- fetches an allowlist of company-information pages;
- reads published posts from the WordPress REST API;
- downloads only same-site media references found in that selected content.
"""
from __future__ import annotations

import csv
import json
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urljoin, urlparse

import scrapy
import trafilatura
from lxml import html
from scrapy.pipelines.files import FilesPipeline

BASE_URL = "https://wuebbe-forst.de"
ALLOWED_HOST = "wuebbe-forst.de"
ROOT_DIR = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT_DIR / "crawl-output"

# Content-only allowlist: commercial/company information, not legal/privacy pages.
COMPANY_PAGES = [
    ("home", f"{BASE_URL}/"),
    ("ueber-uns", f"{BASE_URL}/ueber-uns/"),
    ("gehoelzpflege-und-rodungsarbeiten", f"{BASE_URL}/gehoelzpflege-und-rodungsarbeiten/"),
    ("forstwirtschaft-und-energieholz", f"{BASE_URL}/forstwirtschaft-und-energieholz/"),
    ("biomasseaufbereitung-logistik", f"{BASE_URL}/biomasseaufbereitung-logistik/"),
    ("landschaftspflege-renaturierung-und-maeharbeiten", f"{BASE_URL}/landschaftspflege-renaturierung-und-maeharbeiten/"),
    ("landschafts-kultur-und-wegebau", f"{BASE_URL}/landschafts-kultur-und-wegebau/"),
    ("naturnahe-gewaesserunterhaltung", f"{BASE_URL}/naturnahe-gewaesserunterhaltung/"),
    ("landwirtschaft", f"{BASE_URL}/landwirtschaft/"),
    ("kontakt", f"{BASE_URL}/kontakt/"),
    ("karriere", f"{BASE_URL}/karriere/"),
]

POSTS_API = (
    f"{BASE_URL}/wp-json/wp/v2/posts"
    "?per_page=100&page={page}&_fields=slug,date,link,title,content"
)

MEDIA_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".svg",
    ".mp4", ".mov", ".webm", ".mp3", ".wav", ".ogg", ".pdf", ".zip",
}


def _largest_srcset_url(srcset: str) -> str | None:
    """Pick the largest declared responsive image candidate, not every thumbnail."""
    ranked: list[tuple[float, int, str]] = []
    for index, candidate in enumerate(srcset.split(",")):
        parts = candidate.strip().split()
        if not parts:
            continue
        score = 0.0
        if len(parts) > 1:
            descriptor = parts[1].lower()
            try:
                if descriptor.endswith("w"):
                    score = float(descriptor[:-1])
                elif descriptor.endswith("x"):
                    score = float(descriptor[:-1]) * 1_000_000
            except ValueError:
                score = 0.0
        ranked.append((score, index, parts[0]))
    return max(ranked)[2] if ranked else None


def _content_root(document):
    """Select a likely editorial area; never execute or follow embedded content."""
    candidates = document.xpath("//main")
    if not candidates:
        candidates = document.xpath(
            "//*[contains(concat(' ', normalize-space(@class), ' '), ' entry-content ')]"
        )
    if not candidates:
        candidates = document.xpath("//article")
    if not candidates:
        candidates = document.xpath("//body")
    return candidates[0] if candidates else document


def _drop_noneditorial_nodes(root):
    noise = root.xpath(
        ".//script | .//style | .//nav | .//footer | .//aside | "
        ".//*[@id='comments' or @id='respond' or "
        "contains(translate(@class, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'comment') or "
        "contains(translate(@class, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'cookie') or "
        "contains(translate(@class, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'consent')]"
    )
    for node in noise:
        parent = node.getparent()
        if parent is not None:
            parent.remove(node)


def extract_main_markdown(raw_html: str, source_url: str) -> str:
    """Extract main text as Markdown, excluding navigation, consent UI and comments."""
    try:
        text = trafilatura.extract(
            raw_html,
            url=source_url,
            output_format="markdown",
            include_comments=False,
            include_images=True,
            include_links=True,
            include_tables=True,
            favor_precision=True,
        )
    except Exception:
        text = None
    if text and text.strip():
        return text.strip()

    document = html.fromstring(raw_html)
    root = _content_root(document)
    _drop_noneditorial_nodes(root)
    output = []
    selector = (
        ".//h1 | .//h2 | .//h3 | .//h4 | .//p[not(ancestor::li)] | "
        ".//li | .//blockquote | .//figcaption"
    )
    for node in root.xpath(selector):
        value = " ".join(node.text_content().split())
        if not value:
            continue
        tag = node.tag.lower() if isinstance(node.tag, str) else ""
        prefix = {"h1": "# ", "h2": "## ", "h3": "### ", "h4": "#### ", "li": "- ", "blockquote": "> "}.get(tag, "")
        line = prefix + value
        if not output or output[-1] != line:
            output.append(line)
    return "\n\n".join(output)


def extract_page_media(raw_html: str, source_url: str) -> list[dict[str, str]]:
    """Collect same-site image/file references from the selected content area."""
    document = html.fromstring(raw_html)
    root = _content_root(document)
    _drop_noneditorial_nodes(root)
    found: dict[str, str] = {}

    def add(raw_url: str | None, alt: str = "") -> None:
        if not raw_url or raw_url.startswith(("data:", "javascript:")):
            return
        absolute = urljoin(source_url, raw_url.strip())
        parsed = urlparse(absolute)
        if parsed.scheme not in {"http", "https"} or parsed.hostname != ALLOWED_HOST:
            return
        if "/wp-content/uploads/" not in parsed.path:
            return
        found.setdefault(absolute, alt.strip())

    for image in root.xpath(".//img"):
        alt = image.get("alt", "")
        linked_files = image.xpath("ancestor::a[@href][1]/@href")
        linked_file = linked_files[0] if linked_files else ""
        linked_parsed = urlparse(urljoin(source_url, linked_file))
        linked_ext = PurePosixPath(linked_parsed.path).suffix.lower()
        if (
            linked_file
            and linked_parsed.hostname == ALLOWED_HOST
            and "/wp-content/uploads/" in linked_parsed.path
            and linked_ext in MEDIA_EXTENSIONS
        ):
            # A gallery often links its thumbnail directly to the full-size original.
            add(linked_file, alt)
            continue

        srcset_candidates = [image.get("srcset", "")]
        srcset_candidates.extend(image.xpath("ancestor::picture[1]/source/@srcset"))
        selected = [candidate for candidate in (_largest_srcset_url(value) for value in srcset_candidates) if candidate]
        if selected:
            for candidate in selected:
                add(candidate, alt)
        else:
            for key in ("data-src", "data-lazy-src", "data-original", "src"):
                add(image.get(key), alt)
    for node in root.xpath(".//video[@src] | .//audio[@src] | .//source[@src] | .//a[@href]"):
        url = node.get("src") or node.get("href")
        if url and PurePosixPath(urlparse(urljoin(source_url, url)).path).suffix.lower() in MEDIA_EXTENSIONS:
            add(url, node.get("title", ""))
    return [{"url": url, "alt": alt} for url, alt in sorted(found.items())]


def extract_title(raw_html: str, fallback: str) -> str:
    document = html.fromstring(raw_html)
    title = document.xpath("string((//main//h1 | //article//h1 | //h1)[1])")
    if not title:
        title = document.xpath("string(//title[1])")
    return " ".join(title.split()) or fallback


class WuebbeFocusedSpider(scrapy.Spider):
    name = "wuebbe_focused"
    allowed_domains = [ALLOWED_HOST]

    custom_settings = {
        "ROBOTSTXT_OBEY": True,
        "DOWNLOAD_DELAY": 0.5,
        "CONCURRENT_REQUESTS_PER_DOMAIN": 2,
        "AUTOTHROTTLE_ENABLED": True,
        "AUTOTHROTTLE_START_DELAY": 0.5,
        "AUTOTHROTTLE_MAX_DELAY": 6.0,
        "DOWNLOAD_TIMEOUT": 60,
        "RETRY_TIMES": 1,
        "FILES_STORE": str(ROOT_DIR / "media" / "raw"),
        "ITEM_PIPELINES": {
            f"{__name__}.SourceMediaFilesPipeline": 100,
            f"{__name__}.ContentOnlyExportPipeline": 300,
        },
        "LOG_LEVEL": "INFO",
        "FEED_EXPORT_ENCODING": "utf-8",
    }

    async def start(self):
        for slug, url in COMPANY_PAGES:
            yield scrapy.Request(
                url,
                callback=self.parse_company_page,
                cb_kwargs={"slug": slug},
            )
        yield scrapy.Request(
            POSTS_API.format(page=1),
            callback=self.parse_posts,
            meta={"page": 1},
        )

    def parse_company_page(self, response, slug: str):
        media_references = extract_page_media(response.text, response.url)
        yield {
            "kind": "page",
            "slug": slug,
            "url": response.url,
            "title": extract_title(response.text, slug.replace("-", " ").title()),
            "markdown": extract_main_markdown(response.text, response.url),
            "media_references": media_references,
            "file_urls": [entry["url"] for entry in media_references],
        }

    def parse_posts(self, response):
        page = response.meta["page"]
        try:
            posts = json.loads(response.text)
        except json.JSONDecodeError as exc:
            self.logger.error("WordPress posts API returned invalid JSON on page %s: %s", page, exc)
            return

        for post in posts:
            # The only known post is WordPress's stock starter post, not company copy.
            if post.get("slug") == "hello-world":
                self.crawler.stats.inc_value("wuebbe/placeholder_posts_skipped")
                continue
            url = post.get("link", "")
            if urlparse(url).hostname != ALLOWED_HOST:
                continue
            rendered = post.get("content", {}).get("rendered", "")
            title_html = post.get("title", {}).get("rendered", post.get("slug", "Untitled"))
            title = " ".join(html.fromstring(title_html).text_content().split()) if title_html else "Untitled"
            media_references = extract_page_media(rendered, url)
            yield {
                "kind": "article",
                "slug": post.get("slug", "article"),
                "url": url,
                "date": post.get("date", ""),
                "title": title,
                "markdown": extract_main_markdown(rendered, url),
                "media_references": media_references,
                "file_urls": [entry["url"] for entry in media_references],
            }

        if len(posts) == 100:
            next_page = page + 1
            yield scrapy.Request(
                POSTS_API.format(page=next_page),
                callback=self.parse_posts,
                meta={"page": next_page},
            )

class SourceMediaFilesPipeline(FilesPipeline):
    """Download media files referenced by the selected pages and posts."""

    def file_path(self, request, response=None, info=None, *, item=None):
        path = unquote(urlparse(request.url).path)
        marker = "/wp-content/uploads/"
        relative = path.split(marker, 1)[1] if marker in path else PurePosixPath(path).name
        safe_parts = [part for part in PurePosixPath(relative).parts if part not in {"", ".", ".."}]
        return PurePosixPath(*safe_parts).as_posix() if safe_parts else "unknown-media"


class ContentOnlyExportPipeline:
    """Write text-only Markdown plus a media index; never mirrors page assets/code."""

    def __init__(self):
        self.pages: list[dict] = []
        self.articles: list[dict] = []
        self.media: dict[str, dict] = {}

    @classmethod
    def from_crawler(cls, crawler):
        pipeline = cls()
        pipeline.crawler = crawler
        return pipeline

    def process_item(self, item):
        kind = item.get("kind")
        if kind == "page":
            self.pages.append(dict(item))
        elif kind == "article":
            self.articles.append(dict(item))
        else:
            return item

        requested = set(item.get("file_urls", []))
        downloaded = {entry.get("url"): entry for entry in item.get("files", [])}
        for reference in item.get("media_references", []):
            url = reference.get("url", "")
            if not url:
                continue
            file_info = downloaded.get(url, {})
            status = file_info.get("status") or ("failed" if url in requested else "not-requested")
            local_path = (
                f"research/wuebbe/media/raw/{file_info['path']}"
                if file_info.get("path")
                else ""
            )
            page_slug = item.get("slug", kind)
            if url in self.media:
                record = self.media[url]
                referenced_on = set(record["referenced_on"].split(","))
                referenced_on.add(page_slug)
                record["referenced_on"] = ",".join(sorted(referenced_on))
                if status in {"downloaded", "uptodate"} and record["download_status"] not in {"downloaded", "uptodate"}:
                    record["download_status"] = status
                    record["local_path"] = local_path
                continue
            self.media[url] = {
                "filename": PurePosixPath(urlparse(url).path).name,
                "extension": PurePosixPath(urlparse(url).path).suffix.lower().lstrip("."),
                "alt_text": reference.get("alt", ""),
                "source_url": url,
                "download_status": status,
                "local_path": local_path,
                "referenced_on": page_slug,
            }
        return item

    def close_spider(self):
        OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        stats = self.crawler.stats
        media_rows = list(self.media.values())
        downloaded = sum(row["download_status"] in {"downloaded", "uptodate"} for row in media_rows)
        network_errors = int(stats.get_value("downloader/exception_count", 0) or 0)
        ignored_http_errors = int(stats.get_value("httperror/response_ignored_count", 0) or 0)
        has_source_items = bool(self.pages or self.articles or media_rows)
        complete = (
            len(self.pages) == len(COMPANY_PAGES)
            and downloaded == len(media_rows)
            and network_errors == 0
            and ignored_http_errors == 0
        )
        summary = {
            "status": "no_source_data" if not has_source_items else "complete" if complete else "partial",
            "expected_company_pages": len(COMPANY_PAGES),
            "company_pages": len(self.pages),
            "wordpress_posts": len(self.articles),
            "placeholder_posts_skipped": int(stats.get_value("wuebbe/placeholder_posts_skipped", 0) or 0),
            "selected_media_references": len(media_rows),
            "downloaded": downloaded,
            "media_download_failures": max(0, len(media_rows) - downloaded),
            "network_exceptions": network_errors,
            "ignored_http_responses": ignored_http_errors,
            "successful_http_responses": int(stats.get_value("downloader/response_count", 0) or 0),
            "media_scope": "same-site files referenced on selected company pages and posts only",
            "output_scope": "content markdown + selected media files only; no full-site mirror",
        }
        if not has_source_items:
            (OUTPUT_DIR / "crawl-summary.json").write_text(
                json.dumps(summary, ensure_ascii=False, indent=2) + "\n",
                encoding="utf-8",
            )
            return

        order = {url.rstrip("/"): index for index, (_, url) in enumerate(COMPANY_PAGES)}
        self.pages.sort(key=lambda page: order.get(page.get("url", "").rstrip("/"), 999))
        self.articles.sort(key=lambda article: (article.get("date", ""), article.get("url", "")))

        company_lines = [
            "# Wübbe — tekst z wybranych stron źródłowych",
            "",
            "> Treść redakcyjna i odnośniki do mediów. Bez kopii HTML/CSS/JS i bez pełnego mirrora witryny.",
            "",
        ]
        for page in self.pages:
            company_lines.extend([
                f"## {page.get('title') or page.get('slug')}",
                "",
                f"**Źródło:** {page.get('url', '')}",
                "",
                page.get("markdown", "").strip() or "_(Brak wyodrębnionej treści tekstowej.)_",
            ])
            references = page.get("media_references", [])
            if references:
                company_lines.extend(["", "### Media wskazane na stronie", ""])
                company_lines.extend(
                    f"- [{entry.get('alt') or 'plik'}]({entry['url']})"
                    for entry in references
                )
            company_lines.extend(["", "---", ""])
        (OUTPUT_DIR / "company-content.md").write_text("\n".join(company_lines).rstrip() + "\n", encoding="utf-8")

        article_lines = [
            "# Artykuły z WordPressa",
            "",
            "> Wpisy pobierane są z publicznego API `wp/v2/posts`; komentarze nie są częścią eksportu.",
            "",
        ]
        for article in self.articles:
            article_lines.extend([
                f"## {article.get('title') or article.get('slug')}",
                "",
                f"**Źródło:** {article.get('url', '')}  ",
                f"**Data:** {article.get('date', '')}",
                "",
                article.get("markdown", "").strip() or "_(Brak wyodrębnionej treści tekstowej.)_",
                "",
                "---",
                "",
            ])
        if not self.articles:
            if summary["placeholder_posts_skipped"]:
                article_lines.append("_(Nie znaleziono wpisów firmowych. Domyślny wpis WordPressa „Hello world!” pominięto.)_")
            else:
                article_lines.append("_(Brak opublikowanych wpisów.)_")
        (OUTPUT_DIR / "article-content.md").write_text("\n".join(article_lines).rstrip() + "\n", encoding="utf-8")

        fields = ["filename", "extension", "alt_text", "source_url", "download_status", "local_path", "referenced_on"]
        media_rows.sort(key=lambda record: (record.get("filename", ""), record.get("source_url", "")))
        with (OUTPUT_DIR / "media-index.csv").open("w", newline="", encoding="utf-8") as stream:
            writer = csv.DictWriter(stream, fieldnames=fields)
            writer.writeheader()
            writer.writerows(media_rows)

        (OUTPUT_DIR / "crawl-summary.json").write_text(
            json.dumps(summary, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
