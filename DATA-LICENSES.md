# Data and external-service notices

The AGPL-3.0-only software license applies to original CityVia code and corresponding source, not to third-party data or software. The following records preserve their own licensing and attribution terms:

| Material | Source and license | Notes |
|---|---|---|
| City atlas (`web/cities.json`) | [GeoNames](https://www.geonames.org/export/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Modified by CityVia: European/Italian selection, normalised names and administrative codes, trimmed aliases and duplicates; snapshot dated 2026-12-23. |
| Structured points of interest (`web/places-extra.json`, raw/label data) | [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing), [CC0](https://creativecommons.org/publicdomain/zero/1.0/) for structured data | CityVia normalised/merged selected records and adds original editorial text. Wikidata links and date remain visible. |
| Remote photo catalogue (`web/photos.json`, photo metadata files) | [Wikimedia Commons](https://commons.wikimedia.org/) | Photos remain subject to the licence listed for each record, at its individual file page. Files are not bundled; credit fields contain author, title, source and license. Consult each linked file page for precise terms, including any share-alike obligation. |
| Map tiles and live POI data | [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL](https://opendatacommons.org/licenses/odbl/) | Live provider terms also apply. No map tiles are bundled. Do not remove map attribution. |
| Leaflet 1.9.4 | [Leaflet upstream](https://github.com/Leaflet/Leaflet/tree/v1.9.4), BSD-2-Clause | Unmodified library; copyright preserved in vendor files and `web/assets/leaflet-license.txt`. Preferred upstream sources available at the cited tag. |
| Reference exchange rates | [Frankfurter](https://frankfurter.dev/) and its official data providers | Dated indicative rates; no guarantee of live trading price. |
| Travel tariffs, official tourist links and contacts | Each named provider, linked in the guide | Factual prices, links and original CityVia summaries; provider information may change. No license to third-party websites is granted here. |

External routing is subject to the corresponding provider's usage constraints, including [FOSSGIS/OSRM](https://routing.openstreetmap.de/about.html). Public transit uses [Transitous](https://transitous.org/sources/) on explicit request, under its [usage policy](https://transitous.org/api/). CityVia is a free noncommercial app with no ads or paid features. An optional external donation is an unconditional gift to support the open-source project, not an in-app purchase or payment for routing, data or other functionality. Requests are throttled per worker instance, with no background polling or automatic retries. If use grows, do not increase traffic without arranging suitable capacity. External planners and operator links remain available; confirm fares and accessibility independently.

CityVia does not claim ownership of any external source or photo. The official project name and logo are not a grant of rights to misrepresent affiliation.

### City cover photographs (1.7.4)

`web/city-covers.json` records selected city images derived from Wikimedia Commons image metadata and Wikidata P18, or a verified local point of interest, with city coordinates and author, file and licence links. The data are not an assertion of endorsement. All thumbnails remain hosted by Wikimedia; their individual licences apply. Dynamic covers request only the selected city centre from Commons, require a geographically relevant reusable-licensed image and preserve author attribution. No image is fabricated; unavailable covers fall back to a neutral background.

The 1.7.4 guide identity table is derived from the verified city-centre catalog; it records editorial keys, ISO country and geographic centres, to prevent unrelated namesakes from inheriting guide content. Routes are submitted by POST by current clients; third-party routing services may still log their requests. Backwards-compatible GET is retained for existing installations, with no-store. Request controls are per worker instance, not a distributed quota.
