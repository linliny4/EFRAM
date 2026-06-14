# Development Roadmap

## Phase 0: Stabilize The Current Prototype - Complete

Goal:

Make the app load reliably and remove current JavaScript errors.

Tasks:

- Inspected `index.html`, `styles.css`, and `app.js`.
- Replaced the old static marker DOM assumptions with Leaflet layer groups.
- Kept the existing ranking, field reports, response modes, and export feature working.
- Ran browser checks on desktop and mobile; no page errors were found.

Acceptance criteria:

- App opens without runtime errors.
- Ranked source cards render.
- Selecting a source updates the detail panel.
- Mode buttons recalculate rankings.
- Field report buttons update rankings.

## Phase 1: Real Interactive Map - Complete

Goal:

Replace the simulated picture-style map with a real map.

Tasks:

- Added local vendored Leaflet 1.9.4.
- Added OpenStreetMap roads and places.
- Added Esri satellite imagery as a toggleable layer.
- Converted demo water sources from x/y positions to latitude/longitude.
- Rendered source markers using score/status colors.
- Rendered response assets as map markers.
- Added demo fire perimeter and fire-front overlay.
- Added route/access overlays for demo purposes.

Acceptance criteria:

- Users can pan and zoom the map.
- Source markers match ranked list selections.
- Layer toggles work.
- The map remains usable on desktop, tablet, and phone.

## Phase 2: Official Data, DEA Water, And Satellite Layers - MVP Complete

Goal:

Add real official geospatial overlays.

Tasks:

- Added DEA Water Observations WMS layer.
- Added Esri satellite imagery layer.
- Added Water Corporation `Water Hydrant (WCORP-070)` incident-area GeoJSON from WA SLIP / data.wa.gov.au.
- Added Water Corporation `Water Standpipe (WCORP-071)` wider Perth Hills GeoJSON from WA SLIP / data.wa.gov.au.
- Added official hydrant and standpipe context layers plus conservative shortlist candidates in the ranked source list.
- Add official fire-intelligence or thermal-detection layers only if an appropriate source is approved later.
- Add layer attribution.
- Add caveats explaining data delay and uncertainty.
- Add layer freshness indicators where possible.
- Test around a Perth Hills demo location.

Acceptance criteria:

- DEA water layer displays when enabled.
- Satellite imagery displays when enabled.
- The interface clearly distinguishes official layers from demo data.
- Users can turn layers on and off.

## Phase 3: Data Model And Ranking Engine

Goal:

Move from hard-coded demo data toward structured operational data.

Tasks:

- Move water sources into GeoJSON or a structured JS module.
- Add source metadata fields: authority, confidence, freshness, permission, water type, capacity, and access risk.
- Add scoring tests.
- Add mode-specific scoring weights.
- Add visible score explanation.
- Add data conflict handling.

Acceptance criteria:

- Ranking can be explained source by source.
- Score changes are predictable.
- Tests cover classification and mode switching.

## Phase 4: Offline And Rural Communications

Goal:

Make the prototype realistic for rural fireground conditions.

Tasks:

- Add a service worker for cached app files.
- Cache an incident package with water sources, map extent, routes, and last-known data.
- Store field reports locally when offline.
- Sync queued reports when online.
- Add clear offline/cached indicators.
- Research options for field connectivity: cellular, Starlink at command post, radio voice, mesh, and local Wi-Fi.

Acceptance criteria:

- App remains usable after reload with cached data.
- Offline reports persist locally.
- Users can see what data is cached and how old it is.

## Phase 5: Responder UX Improvements

Goal:

Make the app more usable under pressure.

Tasks:

- Build separate command dashboard and field mobile layouts.
- Increase tap target clarity.
- Add filters by source type and status.
- Add quick actions for common field reports.
- Add map focus buttons: incident, selected source, best source, own crew.
- Add compact "next action" instructions for field users.

Acceptance criteria:

- A responder can understand the top recommendation quickly.
- Mobile layout works without cramped text or overlapping controls.
- Critical warnings are visible without reading long explanations.

## Phase 6: Validation And Operational Readiness

Goal:

Prepare the prototype for serious review by emergency-management stakeholders.

Tasks:

- Review assumptions with firefighters or emergency managers.
- Validate scoring factors and thresholds.
- Add audit trail for reports and ranking changes.
- Add security model for sensitive infrastructure data.
- Create demo script for IEEE submission.
- Create final screenshots and short product video.

Acceptance criteria:

- The system can explain its ranking decisions.
- Limitations are clearly documented.
- Demo is stable and realistic.
- The project does not overclaim operational readiness.

## Suggested Next Build Order

1. Move remaining demo source and incident data into GeoJSON or structured modules.
2. Add tests for scoring, source classification, hydrant transformation, and field reports.
3. Add Google Directions API or agency routing only after licensing, keys, and validation are agreed.
4. Expand the service worker from app-shell caching to a cached incident package.
5. Add feed freshness metadata and confidence scoring.
6. Integrate approved fire-intelligence layers when available.
7. Add map focus controls for incident, selected source, best source, and own crew.
