# TameTV website

The official website for TameTV: the product home page in 11 languages (`en`, `zh-Hans`, `zh-Hant`, `ja`, `ko`, `de`, `fr`, `es`, `pt-BR`, `ru`, and `id`), 13 TV platform setup guides, and public support and legal pages. It is a static Jekyll site with no theme, no JavaScript framework, no build step, and no third-party requests, built directly by GitHub Pages (`github-pages` gem: Jekyll 3.10, kramdown, jekyll-sitemap) from `main`.

Aligned with **TameTV iOS 1.6.3** (iOS 17.0+ / iPadOS 17.0+) and **TameTV Android 1.6.2** (Android 8.0+).

| Page | URL | Purpose |
|---|---|---|
| Home | https://loungemote.github.io/TameTV/ | Marketing URL |
| Download | https://loungemote.github.io/TameTV/download/ | Smart store redirect (QR target) |
| Support | https://loungemote.github.io/TameTV/support/ | Support page |
| Privacy | https://loungemote.github.io/TameTV/privacy/ | Privacy Policy |
| Terms | https://loungemote.github.io/TameTV/terms/ | Terms of Use / EULA |

Both apps open the same privacy, terms, and support URLs. Keep the iOS `Links.swift` and Android link constants in step with `_config.yml`.

## Layout

```
_config.yml            site settings: email (tametvapp@outlook.com), effective date, Google Play and App Store links, url, and baseurl
index.html             home page (English, default); copy in _data/home/en.yml
zh/ zh-hant/ ja/ ko/ de/ fr/ es/ pt-br/ ru/ id/
                       translated home pages; copy in _data/home/<i18n>.yml
_remotes/              13 TV platform pages, e.g. /samsung-tv-remote/, /vestel-tv-remote/ (`remote` layout)
llms.txt               plain summary for AI assistants and search tools
privacy.md terms.md support.md   text pages (Markdown, `page` layout)
after-a-tv-cleanup.md  after-cleanup check guide for Google TV, Android TV, and Fire TV
404.html download.html robots.txt site.webmanifest favicon.ico favicon.svg
_layouts/              default.html, home-i18n.html, page.html, remote.html
_includes/             head, header, footer, store-badge, download-qr, icon, logo, trademarks
_data/home/*.yml       home page copy per language (hero showcase, 3 feature pillars, 13 TVs, pricing & privacy, FAQ, download, footer)
_data/platforms.yml    13 supported TV platforms (plain text only, no vendor logos)
_data/languages.yml    11 translated home pages (hreflang and language switcher)
_data/store_qr.json    generated unified smart-download QR target and artwork path
_data/app.yml          app versions, OS requirements, and structured-data feature lists
assets/css/main.css    Hearth dark-theme styles
assets/js/main.js      minimal progressive-enhancement interactions
assets/fonts/          Inter (variable, latin and latin-ext), self-hosted under SIL Open Font License
assets/img/            app screens (WebP), hero-scene.webp, icons, badges, QR codes, social image
tools/                 check_site.py, test_site_branding.py, test_store_availability.py, render_assets.py, generate_store_qr.py
```

## Configuration

Key settings live in `_config.yml`:

- `email`: `tametvapp@outlook.com` (must match `supportEmail` in both apps).
- `effective_date`: shown on Privacy Policy and Terms of Use (a page can also override it via front-matter `effective_date`).
- `google_play_url`: `https://play.google.com/store/apps/details?id=com.pesafy.loungemote`.
- `app_store_url`: `https://apps.apple.com/app/id6817682889` (`app_store_id: "6817682889"`).

Brand rule: render TV brand names in plain text only (never vendor logos) alongside `_includes/trademarks.html`.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/TameTV/.

## Checks

```bash
bundle exec jekyll build
python3 tools/check_site.py
python3 tools/test_site_branding.py
python3 tools/test_store_availability.py
```
