"""Optional built-app regression check. Requires Python Playwright and its browser.

Run npm run build and npm run preview, then run
python tests/browser/utility_fixes.py --catalog http://127.0.0.1:4173/catalog/
"""
import argparse
import csv
import datetime
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def verify(page, catalog):
    def open_tool(name):
        page.goto(catalog + "#" + name)
        card = page.locator(".palm-card").first
        expect(card).to_be_visible()
        return card

    def value(card, label, expected):
        expect(card.locator(f'[data-result-label="{label}"]')).to_have_attribute("data-result-value", expected)

    def enter(card, values):
        for field, text in zip(card.locator('input[type="number"]').all(), values, strict=True):
            field.fill(str(text))

    utc = datetime.timezone.utc
    page.clock.set_fixed_time(datetime.datetime(2026, 12, 1, 15, tzinfo=utc))
    card = open_tool("timezone")
    card.locator("select").first.select_option("Asia/Tokyo")
    value(card, "Local Date", "Wed, Dec 2")
    page.clock.set_fixed_time(datetime.datetime(2026, 12, 1, 1, tzinfo=utc))
    card.locator("select").first.select_option("America/Los_Angeles")
    value(card, "Local Date", "Mon, Nov 30")

    card = open_tool("debtpay")
    enter(card, [1300, 0, 1, 0])
    value(card, "Without Extra", "108 yr 4 mo")
    with page.expect_download() as download:
        card.get_by_role("button", name="Export as CSV").click()
    with Path(download.value.path()).open(encoding="utf-8-sig") as stream:
        schedule = [r for r in csv.reader(stream) if r and r[0].startswith("M") and r[0][1:].isdigit()]
    assert len(schedule) == 1300 and schedule[-1] == ["M1300", "$1", "$0", "$0"]

    card = open_tool("ccpayoff")
    enter(card, [1000, 24, 5, 500, 24, 5, 0])
    value(card, "Avalanche Months", "Not paid off within 100 years")
    value(card, "Snowball Interest", "Unavailable")
    value(card, "Recommended Strategy", "Unavailable")

    card = open_tool("rentvsbuy")
    enter(card, [12000, 0, 2, 0, 1, 0, 0, 0, 0, 100, 0])
    value(card, "Total Buy Cost", "$12,000")
    value(card, "Net Buy Cost", "$0")
    card = open_tool("idealweight")
    expect(card.get_by_text("Range of formula estimates", exact=True)).to_be_visible()
    expect(card).not_to_contain_text("healthy population")
    expect(card).not_to_contain_text("Healthy Range")

    card = open_tool("pomodoro")
    enter(card, [1, 2])
    card.get_by_role("button", name="Start", exact=True).click()
    value(card, "Time remaining", "00:59")
    card.get_by_role("button", name="Pause", exact=True).click()
    page.wait_for_timeout(1100)
    value(card, "Time remaining", "00:59")
    card.get_by_role("button", name="Start", exact=True).click()
    value(card, "Time remaining", "00:58")
    card.get_by_role("button", name="Reset", exact=True).click()
    value(card, "Time remaining", "01:00")

    enter(card, [0.05, 1])
    card.get_by_role("button", name="Start", exact=True).click()
    expect(card.get_by_text("Break · cycle 2", exact=True)).to_be_visible()
    card.get_by_role("button", name="Pause", exact=True).click()
    expect(card.get_by_text("Paused · 1 completed cycles", exact=True)).to_be_visible()

    # Inject a temporary failure so retry and rounding are deterministic.
    calls = []
    def rate(route):
        calls.append(route.request.url)
        headers = {"Access-Control-Allow-Origin": "*", "Content-Type": "application/json"}
        quote = {"base": "USD", "quote": "EUR", "date": "2026-11-30", "rate": 0.9}
        route.fulfill(status=503 if len(calls) == 1 else 200, headers=headers, body=json.dumps(quote))

    page.route("**/api/rates?*", rate)
    card = open_tool("fx")
    card.get_by_role("button", name="Convert amount", exact=True).click()
    expect(card.locator("output")).to_contain_text("$100.00 = €90.00")
    expect(card.locator("output")).to_contain_text("2026-11-30")
    assert len(calls) == 2 and all(url.endswith("?base=USD&target=EUR") for url in calls)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--catalog", required=True)
    parser.add_argument("--browser", choices=["chromium", "webkit"], default="chromium")
    parser.add_argument("--executable")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = getattr(playwright, args.browser).launch(executable_path=args.executable)
        try:
            page = browser.new_page(locale="en-US", timezone_id="America/New_York")
            # Exercise the silent fallback on headless hosts without an audio device.
            if args.browser == "webkit":
                page.add_init_script("window.AudioContext = undefined; window.webkitAudioContext = undefined;")
            verify(page, args.catalog.rstrip("/") + "/")
            print("All seven built-app regression checks passed.")
        finally:
            browser.close()
