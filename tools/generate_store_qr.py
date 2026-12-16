#!/usr/bin/env python3
"""Generate the unified smart-download QR asset from _config.yml. Requires qrcode==8.2.

The single QR points to /download/, which automatically routes iPhone/iPad visitors
to the App Store and Android visitors to Google Play while keeping a fallback store
picker for desktop or blocked in-app browsers.
"""
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import qrcode
from qrcode.image.svg import SvgPathFillImage

ROOT = Path(__file__).resolve().parents[1]
QR_IMAGE_PATH = "/assets/img/download-qr.svg"


def is_play_listing(parsed):
    return (parsed.netloc == "play.google.com" and parsed.path == "/store/apps/details"
            and bool(parse_qs(parsed.query).get("id")))


def is_app_store_listing(parsed):
    return parsed.netloc == "apps.apple.com" and re.search(r"/id\d+$", parsed.path) is not None


STORES = {
    "google_play": ("google_play_url", is_play_listing,
                    "google_play_url must point to a Google Play app listing."),
    "app_store": ("app_store_url", is_app_store_listing,
                  "app_store_url must point to an App Store app listing."),
}


def build_download_url(config):
    site_url = (config.get("url") or "").strip().rstrip("/")
    baseurl = (config.get("baseurl") or "").strip().strip("/")
    parsed = urlparse(site_url)
    if parsed.scheme != "https" or not parsed.netloc:
        raise ValueError("url must be an https URL in _config.yml.")
    return f"{site_url}/{baseurl}/download/" if baseurl else f"{site_url}/download/"


def main():
    config = json.loads(subprocess.check_output([
        "ruby", "-ryaml", "-rjson", "-e", "puts YAML.load_file(ARGV[0]).to_json",
        str(ROOT / "_config.yml"),
    ], text=True))

    active_stores = []
    for store, (key, is_listing, error) in STORES.items():
        url = (config.get(key) or "").strip()
        if not url:
            continue
        parsed = urlparse(url)
        if parsed.scheme != "https" or not is_listing(parsed):
            raise ValueError(error)
        active_stores.append(store)

    metadata = {}
    out_file = ROOT / QR_IMAGE_PATH.lstrip("/")
    if active_stores:
        download_url = build_download_url(config)
        qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4)
        qr.add_data(download_url)
        qr.make(fit=True)
        qr.make_image(image_factory=SvgPathFillImage).save(out_file)
        metadata["download"] = {"url": download_url, "image": QR_IMAGE_PATH}
        print(f"Generated {QR_IMAGE_PATH} for {download_url}")
    elif out_file.exists():
        out_file.unlink()

    (ROOT / "_data/store_qr.json").write_text(json.dumps(metadata, indent=2) + "\n")


if __name__ == "__main__":
    main()
