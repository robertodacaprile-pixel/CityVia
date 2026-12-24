# CityVia — European travel guide

**Version 1.7.4 · 24 December 2026**

CityVia is a free multilingual progressive web application (PWA) for exploring Europe, with particular attention to Italy. No account or payment is required by the app. An optional external PayPal link supports development voluntarily; no features, service access or benefits are sold. It has a catalogue of 110,085 populated locations (20,368 in Italy), 2,995 structured points of interest in 133 cities, 751 photo-credit records, maps, gastronomy, restaurants, accommodation, parking, verified accessibility information, operator fare cards and a 22-currency EUR converter.

[Official CityVia web app](https://cityvia.roberto-dacaprile.chatgpt.site/)

## Features

- Source-verified city cover photographs from Commons and Wikidata, with credit and licence; on-demand lookup uses the selected city centre only, never raw GPS. If no suitable photo is available, a neutral background is displayed.
- Online help in Italian, English, German, Spanish and French.

- Five-language interface (Italian, English, German, Spanish and French); city introductions in all five languages. Some detailed content falls back to English, indicated in the UI.
- Optional browser-permitted geolocation, manual city search, favourites and downloadable local itinerary.
- Local currency and EUR equivalents with dated reference exchange rates.
- Offline cached text catalogue and favourites; live maps, photos, rates and routing require a connection.
- Walking/driving route estimates through OSRM when available; public transport journeys via Transitous with source-linked stops and times and external official planner fallback (confirm before travel).
- Source-linked admission and disability/accessibility information; unknown benefits are not asserted as confirmed.

## Run locally

Requires Python 3 and Node.js 20+ (no npm package installation necessary). From the repository directory:

```sh
python3 build_worker.py
node test.mjs
node preview.mjs --port 5173
```

Open http://localhost:5173/ in a browser. The build assembles the editable `web/` source and `worker/api.js` into a Worker ES module at `dist/server/index.js`. Hosting is not required for local use. Any production host configuration must be supplied by the deployer. HTTPS is required in production for browser geolocation and service-worker features. Do not use shared demonstration APIs for bulk traffic.

## Project structure

- `web/`: interface, JavaScript modules, catalogue, styles, manifest, icon, attribution and legal pages.
- `worker/api.js`: limited, user-initiated external requests for places, rates and walking/driving/public transport routes, with a conservative Transitous throttle.
- `build_worker.py`, `preview.mjs`, `test.mjs`: reproducible build, local preview and validation.
- Data preparation scripts and raw public-source snapshots are included; the published catalogue is directly editable and already built into `web/`.

## Changes in 1.7.4

- Editorial data, restaurant menus, transport and accessibility information now resolve only against 134 explicit country-and-centre identities; unmatched localities use the catalogue and regional fallback.
- Routing uses an uncached POST from the browser; legacy validated GET remains for existing clients. Provider requests have bounded per-instance caches and backoff (not a globally distributed quota).
- Explicit guide coverage, keyboard tabs and focus indicators; expanded privacy and source notices.
- `npm test` builds automatically; `node generate-guide-identities.mjs` regenerates the verified identity table.

## License

Original CityVia software is released under **GNU AGPL-3.0-only**. See [LICENSE](LICENSE) and [COPYRIGHT](COPYRIGHT). Third-party data and libraries retain their own licenses; see [DATA-LICENSES.md](DATA-LICENSES.md). The name and logo identify the official project; no trademark or endorsement rights are granted by the software license.

Copyright (c) 2026 Roberto Da Caprile.

## Italiano

CityVia è gratuita e multilingue. Il codice sorgente completo dell'app e le istruzioni per la compilazione sono disponibili qui. Le licenze e le fonti dei dati, delle foto e dei componenti di terzi sono separate dalla licenza del software. Le tariffe, gli orari, l'accessibilità e i percorsi devono essere ricontrollati presso i gestori ufficiali prima del viaggio.
