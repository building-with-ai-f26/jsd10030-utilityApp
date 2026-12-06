"""Built-app regressions; conversion is mocked unless --live-currency is supplied."""
import argparse
import csv
import json
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def verify(page, catalog, live_currency=False):
    page.goto(catalog)

    def tool(key):
        page.locator(f'a[href="#{key}"]').first.click()
        card = page.locator('.palm-card').first
        expect(card).to_be_visible()
        return card

    def row(card, label, expected):
        expect(card.locator(f'[data-result-label="{label}"]')).to_have_attribute('data-result-value', expected)

    def numbers(card, values):
        for field, value in zip(card.locator('input[type=number]').all(), values, strict=True):
            field.fill(str(value))

    def back():
        page.locator('.back-link').click()
        expect(page.locator('.match-count')).to_be_visible()

    card = tool('fuelcost')
    card.get_by_role('button', name='MPG (US)', exact=True).click()
    numbers(card, [300, 30, 3.5])
    row(card, 'Fuel Used', '10 US gallons')
    row(card, 'Total Cost', '$35.00')
    card.locator('input[type=number]').nth(1).fill('0')
    expect(card.get_by_role('status')).to_contain_text('positive fuel efficiency')
    expect(card.locator('[data-result-label="Trip Fuel Cost"]')).to_have_count(0)
    expect(card.locator('[data-result-label="Total Cost"]')).to_have_count(0)
    back()
    card = tool('fuelcost')
    expect(card.get_by_role('button', name='MPG (US)', exact=True)).to_have_attribute('aria-pressed', 'true')
    assert [field.input_value() for field in card.locator('input[type=number]').all()] == ['300', '30', '3.5']
    row(card, 'Fuel Used', '10 US gallons')
    row(card, 'Distance', '300 mi')
    row(card, 'Total Cost', '$35.00')
    card.get_by_role('button', name='L / 100km', exact=True).click()
    numbers(card, [500, 8, 1.6])
    row(card, 'Fuel Used', '40 litres')
    row(card, 'Total Cost', '$64.00')
    card.get_by_role('button', name='km / L', exact=True).click()
    numbers(card, [500, 12.5, 1.6])
    row(card, 'Fuel Used', '40 litres')
    row(card, 'Total Cost', '$64.00')
    back()
    card = tool('fuelcost')
    row(card, 'Distance', '500 km')
    row(card, 'Efficiency', '14 km/L')
    print('PASS: US 10 gallons/$35.00; zero MPG clears estimate; return restores matching mode/units; both metric modes 40 litres/$64.00.')
    back()

    card = tool('savings')
    numbers(card, [1200, 0, 0, 0.5])
    row(card, 'Monthly Saving Needed', '$200')
    row(card, 'Projected Total', '$1,200')
    row(card, 'Interest Earned', '$0')
    chart = card.locator('svg[data-final-month]')
    expect(chart).to_have_attribute('data-final-month', '6')
    expect(chart).to_have_attribute('data-final-balance', '1200.00')
    expect(chart).to_have_attribute('aria-label', re.compile(r'month 6: \$1,200'))
    with page.expect_download() as download:
        card.get_by_role('button', name='Export as CSV').click()
    with Path(download.value.path()).open(encoding='utf-8-sig') as stream:
        schedule = [r for r in csv.reader(stream) if r and re.fullmatch(r'M\d+', r[0])]
    assert len(schedule) == 6 and schedule[-1] == ['M6', '$200', '$0', '$1,200'], schedule[-1]
    numbers(card, [1000, 1200, 0, 0.5])
    expect(card.get_by_role('status')).to_contain_text('Goal already met')
    row(card, 'Monthly Saving Needed', '$0')
    row(card, 'Interest Earned', '$0')
    row(card, 'Projected Total', '$1,200')
    print('PASS: six-month savings $200/month; chart and CSV end M6/$1,200; already met goal $0/month and $0 interest.')
    back()

    calls = []

    def unavailable(route):
        calls.append(route.request.url)
        route.fulfill(status=503, content_type='application/json', body=json.dumps({'error': 'fixture unavailable'}))

    page.route('**/api/rates?*', unavailable)
    card = tool('fx')
    card.get_by_role('button', name='Convert amount', exact=True).click()
    expect(card.locator('output')).to_contain_text('could not complete')
    assert len(calls) == 2  # initial attempt plus the existing one transient retry
    card.get_by_label('Rate source', exact=True).select_option('manual')
    card.get_by_label(re.compile('Manual rate')).fill('0.9')
    card.get_by_role('button', name='Convert amount', exact=True).click()
    expect(card.locator('output')).to_contain_text('$100.00 = €90.00')
    expect(card.locator('output')).to_contain_text('Manual rate entered by you')
    expect(card.locator('output')).to_contain_text('no rate date supplied')
    assert len(calls) == 2
    print('PASS: mocked provider failure; explicit manual rate 0.9 still converts $100 to EUR 90 with no API call or invented date.')
    page.unroute('**/api/rates?*', unavailable)
    if live_currency:
        card.get_by_label('Rate source', exact=True).select_option('reference')
        with page.expect_response(lambda response: '/api/rates?' in response.url) as received:
            card.get_by_role('button', name='Convert amount', exact=True).click()
        response = received.value
        assert response.status == 200, response.status
        rate = response.json()
        expect(card.locator('output')).to_contain_text('Rate dated ' + rate['date'])
        print('LIVE candidate through same-origin backend proxy:', rate)
        print('LIVE displayed result:', card.locator('output').inner_text())


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--catalog', required=True)
    parser.add_argument('--browser', choices=['chromium', 'webkit'], default='chromium')
    parser.add_argument('--live-currency', action='store_true')
    args = parser.parse_args()
    with sync_playwright() as p:
        browser = getattr(p, args.browser).launch()
        try:
            verify(browser.new_page(locale='en-US', timezone_id='America/New_York'), args.catalog, args.live_currency)
        finally:
            browser.close()
