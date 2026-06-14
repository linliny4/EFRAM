# Ready-To-Paste Development Prompt

Use this prompt when starting a new Codex project or development-focused workspace.

```text
You are continuing development of EFRAM: Emergency Fire Response and Action Management.

EFRAM is a prototype for the IEEE Response Quest Challenge. It focuses on Australian bushfire response, specifically helping incident controllers and responders choose the safest and most effective firefighting water sources during a fast-moving incident.

The current workspace contains an EFRAM folder with a static web prototype:
- index.html
- styles.css
- app.js
- README.md
- docs/
- DEA WMS capability files
- Optional thermal/fire-layer reference files

Primary objective:
Develop EFRAM from a simulated dashboard into a realistic responder-grade prototype with an interactive real map, official geospatial overlays, transparent water-source ranking, and offline-aware field usability.

Important current state:
The first Leaflet migration milestone is complete. The app initializes a local vendored Leaflet map, renders demo water sources and assets as markers, draws access routes, shows a demo fire perimeter/front, and exposes toggles for OpenStreetMap, Esri satellite imagery, DEA Water Observations WMS, Water Corporation hydrants, and demo fire intelligence. It also includes optional Google Maps provider mode via `config.js` and Google Maps direction links for selected sources. Browser verification found no page errors; external map/WMS tiles may still fail in restricted-network environments.

Core features to preserve:
- EFRAM name and full form: Emergency Fire Response and Action Management.
- Bushfire scenario in Australia.
- Ranked water-source list.
- Response modes: truck refill, aircraft pickup, portable pump, staging support.
- Field report actions: confirm usable, low water, gate locked, unsafe.
- Offline mode simulation with queued reports.
- Export incident package JSON.
- Change feed and selected source detail panel.

Core features already added:
- Real interactive map using Leaflet.
- OpenStreetMap basemap and Esri satellite imagery.
- DEA Water Observations WMS overlay.
- Water Corporation hydrant layer and nearby hydrant ranking candidates.
- Clear layer toggles.
- Source attribution and caveats.
- Leaflet markers for water sources and assets.
- Fire perimeter/front overlay for the demo incident.
- Desktop and phone responsive checks.
- Basic app-shell service worker.
- Optional Google Maps provider mode via `config.js`.
- Google Maps direction links for selected sources.

Core features to add next:
- Move demo data into GeoJSON or structured modules.
- Add tests for scoring and source classification.
- Expand offline support into a cached incident package.
- Add feed freshness metadata and confidence scoring.
- Add an approved official fire-intelligence or thermal overlay if an appropriate source is chosen later.

Official data endpoints already identified:
- DEA WMS capabilities: https://ows.dea.ga.gov.au/?service=WMS&request=GetCapabilities
- DEA Water Observations Provisional Sentinel-2 NRT layer: ga_s2_wo_provisional_3
- DEA Water Observations style: observations
- Water Corporation `Water Hydrant (WCORP-070)`: https://catalogue.data.wa.gov.au/dataset/water-hydrant
- Water Hydrant ArcGIS layer: https://public-services.slip.wa.gov.au/public/rest/services/SLIP_Public_Services/Infrastructure_and_Utilities/MapServer/6
- Water Corporation `Water Standpipe (WCORP-071)`: https://catalogue.data.wa.gov.au/dataset/water-standpipe
- Water Standpipe ArcGIS layer: https://public-services.slip.wa.gov.au/public/rest/services/SLIP_Public_Services/Infrastructure_and_Utilities/MapServer/7

Recommended WMS configuration:
DEA water:
URL: https://ows.dea.ga.gov.au/
layers: ga_s2_wo_provisional_3
styles: observations
format: image/png
transparent: true

Do not overclaim operational readiness. Treat EFRAM as a decision-support prototype unless validated with emergency services. Add visible warnings that satellite imagery, fire intelligence, and water-observation data may be delayed, incomplete, obscured by smoke/cloud, and unsuitable as the sole source for life-critical decisions.

Development expectations:
- Read the existing code first.
- Keep edits scoped and practical.
- Use existing UI style where possible.
- Verify the app in a browser after changes.
- Check for JavaScript console errors.
- Capture a screenshot after major UI changes.
- Update README and docs when the architecture changes.

Next milestone:
Improve realism:
1. Move demo data into GeoJSON or structured modules.
2. Add confidence/freshness indicators for every data source.
3. Add route/access risk fields.
4. Expand the service worker into a cached incident package.
5. Add tests for scoring and source classification.
6. Add tests for official hydrant transformation and ranking.
7. Add approved official fire-intelligence layers when available.
```
