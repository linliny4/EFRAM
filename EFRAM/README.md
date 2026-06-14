# EFRAM Prototype

EFRAM means Emergency Fire Response and Action Management.

EFRAM is a bushfire response decision-support prototype for ranking firefighting water sources during fast-moving Australian bushfires. It is being developed for the IEEE Response Quest Challenge.

## Start Here

Read these handoff files before developing further:

- `docs/PROJECT_HANDOFF.md`
- `docs/CODEX_PROJECT_PROMPT.md`
- `docs/DATA_SOURCES_AND_INTEGRATION.md`
- `docs/SCORING_MODEL.md`
- `docs/ROADMAP.md`
- `docs/OPERATIONAL_REQUIREMENTS.md`
- `docs/CHALLENGE_SUBMISSION_CONTEXT.md`

## Current App State

The prototype is a self-contained static web dashboard with simulated incident data. It includes:

- Ranked water-source list.
- Response modes for truck refill, aircraft pickup, pump setup, and staging support.
- Field report actions.
- Offline mode simulation.
- Incident change feed.
- Exportable incident package JSON.
- Leaflet operational map with OpenStreetMap, optional Esri satellite imagery, DEA Water Observations WMS, demo fire intelligence, route lines, water-source markers, and asset markers.
- Local vendored Leaflet 1.9.4 files so the map library does not rely on a CDN.
- Water Corporation `Water Hydrant (WCORP-070)` incident-area GeoJSON loaded from WA SLIP / data.wa.gov.au.
- Water Corporation `Water Standpipe (WCORP-071)` wider Perth Hills GeoJSON loaded from WA SLIP / data.wa.gov.au.
- Optional Google Maps provider mode when a Maps JavaScript API key is added to `config.js`.
- Google Maps directions links for selected water sources.
- Manual fire-point placement with a wind-driven prototype spread projection.
- Adjustable fire size and operational source radius controls.
- Rankings now recalculate from the current fire point and closest response units.
- Hydrant/standpipe map context is filtered around the current fire radius, while large sources can remain visible when near response units.
- Live weather sync using Open-Meteo current wind/weather model data when network access is available.
- Draggable response asset markers for tanker, pumper, aircraft, and first responder units.
- A basic service worker for caching the app shell when served over `http://localhost`.

Important: EFRAM is still a decision-support prototype. The water-source records, fire perimeter, fire front, and access routes are curated demo data. Satellite and water-observation layers can be delayed, incomplete, obscured by smoke/cloud, or unavailable.

## Running Locally

From this folder, run a local static server:

```powershell
python -m http.server 5173
```

Then open:

```text
http://127.0.0.1:5173/
```

Opening `index.html` directly can show the dashboard, but service-worker caching only works from a local server.

## Google Maps Setup

The app does not include a Google Maps API key. To enable the Google Maps provider:

1. Create a restricted browser key with the Google Maps JavaScript API enabled.
2. Copy `config.example.js` to `config.js` if needed.
3. Set `googleMapsApiKey` in `config.js`.
4. Keep Leaflet enabled as the operational fallback for DEA WMS overlays and offline/cached demos.

Without a key, the Google Maps button will explain that Google Maps is not configured. The selected-source Google Maps directions link still works because it uses a normal Google Maps URL.

## Data Notes

The official hydrant and standpipe layers are bounded prototype extracts from Water Corporation's public `Water Hydrant (WCORP-070)` and `Water Standpipe (WCORP-071)` datasets. EFRAM treats these coordinates as official infrastructure locations, but not as proof of current water pressure, fittings, permission, route safety, or operational suitability. Field verification and agency procedures remain required.

The previous fake demo entries `Mundaring standpipe` and `Sawyers Creek crossing` are removed from the active source list. Standpipe candidates now come from Water Corporation standpipe records.

The fire spread projection is a prototype visual aid only. It uses the current fire point, wind direction/speed, gusts, and humidity to draw a simple downwind risk shape. It is not a replacement for fire-behaviour modelling, DFES intelligence, field reports, or incident-controller judgement.

## Recommended Next Development Step

Improve realism beyond the MVP:

- Move demo water sources and incident geometry into GeoJSON files.
- Add confidence/freshness indicators from real feed metadata.
- Add a real approved fire-intelligence feed when one is available.
- Replace prototype route estimates with Google Directions API or agency routing only when licensing, keys, and operational validation are in place.
- Expand offline support from cached app shell to a cached incident package and local map tiles.
- Add tests for scoring, source classification, and field report updates.

## Operational Position

EFRAM should be described as a decision-support prototype, not a production firefighter safety system. It needs agency validation, authoritative data agreements, security review, and field testing before real operational reliance.
