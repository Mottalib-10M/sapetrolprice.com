#!/usr/bin/env python3
"""Builds src/data/sarb.json from the South African Reserve Bank's public web indicators and MPC page.

Usage: python3 scripts/data/build-sarb.py
Series: MMRD002A (SARB policy rate, the repo rate) and MMRD000A (prime lending rate), daily since 2023-01-01; the
current market rates table; the upcoming MPC announcement dates listed on the Monetary Policy Committee page.
"""
import datetime as dt, html, json, os, re, subprocess

UA = 'sapetrolprice.com data reader (+https://sapetrolprice.com)'
API = 'https://custom.resbank.co.za/SarbWebApi/WebIndicators/'
MPC_PAGE = 'https://www.resbank.co.za/en/home/what-we-do/monetary-policy/monetary-policy-committee'


def get(url):
    return subprocess.run(['curl', '-sL', '-A', UA, '-m', '60', url], check=True, capture_output=True, text=True).stdout


def api(path):
    # The SARB API resets connections for hours at a time (2026-12-10): keep the last reading, dated, rather than
    # stop the CEF update with it. The pages show the date of the SARB reading (sarb.json "built").
    try:
        return get(API + path)
    except subprocess.CalledProcessError as e:
        print(f'::warning::SARB API unreachable ({API + path}, curl exit {e.returncode}): sarb.json kept from the last reading')
        raise SystemExit(0)


today = dt.date.today().isoformat()
series = {}
for code, key in (('MMRD002A', 'repo'), ('MMRD000A', 'prime')):
    obs = sorted(json.loads(api(f'Shared/GetTimeseriesObservations/{code}/2023-01-01/{today}')), key=lambda o: o['Period'])
    steps, prev = [], None
    for o in obs:
        if o['Value'] != prev:
            steps.append({'from': o['Period'][:10], 'rate': o['Value']}); prev = o['Value']
    series[key] = {'code': code, 'steps': steps, 'last': {'date': obs[-1]['Period'][:10], 'rate': obs[-1]['Value']}}
cur = json.loads(api('CurrentMarketRates'))
WANT = {'MMRD002A': 'repo', 'MMRD000A': 'prime', 'MMRD203A': 'tbill91', 'MMRD212A': 'tbill364', 'MMRD403A': 'jibar3m', 'MMRD855A': 'zaronia'}
market = {WANT[o['TimeseriesCode']]: {'name': o['Name'], 'date': o['Date'][:10], 'rate': o['Value']} for o in cur if o['TimeseriesCode'] in WANT}
page = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', get(MPC_PAGE))))
months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
m = re.search(r'UPCOMING ANNOUNCEMENTS ((?:\d{1,2} (?:%s) \d{4} ?)+)' % '|'.join(months), page, re.I)
mpc = [dt.date(int(y), months.index(mo.lower()) + 1, int(d)).isoformat() for d, mo, y in re.findall(r'(\d{1,2}) (\w+) (\d{4})', m.group(1))] if m else []
dst = os.path.join(os.path.dirname(__file__), '..', '..', 'src', 'data', 'sarb.json')
if not mpc:
    # The MPC page sometimes serves a "please try again in a few moments" shell without the list: keep the last reading.
    mpc = json.load(open(dst))['mpcUpcoming']
    print(f'warning: no UPCOMING ANNOUNCEMENTS list on {MPC_PAGE}; MPC dates kept from the last reading: {mpc}')
out = {'_doc': 'South African Reserve Bank figures read by scripts/data/build-sarb.py. Rates in percent. steps: date from which each rate applied, as published in the daily series.',
       'built': today, 'api': API, 'mpcPage': MPC_PAGE, 'repo': series['repo'], 'prime': series['prime'], 'market': market, 'mpcUpcoming': mpc}
json.dump(out, open(dst, 'w'), indent=1)
print(json.dumps({k: out[k] for k in ('repo', 'prime', 'market', 'mpcUpcoming')}, indent=0)[:2500])
