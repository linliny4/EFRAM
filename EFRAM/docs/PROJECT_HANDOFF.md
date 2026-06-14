# EFRAM Project Handoff

## Project Name

EFRAM: Emergency Fire Response and Action Management

## One Line Summary

EFRAM is a bushfire response decision-support dashboard that combines fire alerts, satellite imagery, weather, road access, and water-source information to rank the best firefighting water options for incident controllers and crews.

## Challenge Context

This project is being prepared for the IEEE Response Quest Challenge. The challenge rewards systems that provide near-real-time disaster awareness, integrate multiple useful data streams, and present information in a way emergency responders can use under pressure.

The submission should align with these criteria:

- Timeliness and real-time responsiveness.
- Comprehensiveness and thoughtful use of available data.
- Integration and synthesis quality.
- Usability and operational readiness.
- Scenario fit, insightfulness, and innovation.

## Disaster Scenario

The focus scenario is fast-moving Australian bushfires, especially incidents affecting rural and peri-urban areas where crews must quickly decide which water sources are safe, accessible, reliable, and worth using.

Bushfires are important because conditions can change rapidly due to wind, heat, smoke, road closures, and fire-front movement. Responders may have limited crews, limited water access, patchy communications, and incomplete information about tanks, dams, hydrants, reservoirs, lakes, and temporary water points.

## Target Users

Primary users:

- Incident controllers.
- Operations officers.
- Sector commanders.
- Water logistics coordinators.

Secondary users:

- Tanker and appliance crews.
- Air operations coordinators.
- Local council or water authority liaisons.
- Planning and intelligence officers.

EFRAM is not mainly a public-facing evacuation app. It is a responder tool for deciding where firefighting water should come from, which sources should be avoided, and how field updates should be fed back into command.

## Core Problem

During a bushfire, crews may know that many water sources exist, but they may not know which one is currently best.

A nearby dam may be too shallow, unsafe, blocked by a locked gate, exposed to the fire front, unsuitable for aircraft, or needed for community water supply. A reservoir may hold a large volume but require controlled access. A static tank may be easy for trucks but useless for aircraft. A river may appear on a map but be too low, smoky, or inaccessible.

EFRAM should reduce the time spent manually comparing these options.

## Core Concept

EFRAM presents a real operational map and ranked water-source list for the current bushfire sector. It pulls together official and geospatial data, applies a transparent scoring model, and gives responders a short action recommendation such as:

"Use Mundaring standpipe first for truck refill. Backup: Mahogany Creek tank. Avoid Sawyers Creek crossing due to low confidence and unsafe access."

The system should show why each source was ranked where it was, not just provide a black-box answer.

## What Makes It Different From DEA

Digital Earth Australia provides valuable satellite and earth observation data, especially water observations. EFRAM does not replace DEA.

EFRAM uses DEA as one input and adds:

- Fire response context.
- Water-source ranking.
- Suitability by response mode, such as truck, aircraft, pump, or staging.
- Route and access awareness.
- Confidence warnings.
- Field report updates from crews.
- Offline/cached operation for poor connectivity.
- A responder-focused interface instead of a data-exploration interface.

In short: DEA helps show what may be present. EFRAM helps decide what responders should do with that information.

## Current Prototype State

The current prototype is in the `EFRAM` folder.

Main files:

- `index.html`: app layout.
- `styles.css`: dashboard styling.
- `app.js`: scoring, simulated data, controls, ranking, field reports, and export.
- `README.md`: basic running instructions.
- `dea_wms_capabilities.xml`: downloaded DEA WMS capabilities.
- `hotspots_wms_capabilities.xml`: downloaded reference file only; not a current core requirement.
- `recent-hotspots.json`: large downloaded reference file only; review before using or remove later.
- `efram-screenshot.png`: previous visual verification screenshot.

Important current code note:

The Leaflet migration has been completed for the prototype MVP. `app.js` now initializes an interactive map, renders ranked water-source markers and emergency assets, draws demo access routes, shows a manual demo fire perimeter/front, and exposes layer toggles for OpenStreetMap, Esri satellite imagery, DEA Water Observations WMS, Water Corporation hydrants, and demo fire intelligence.

The app now includes bounded official extracts from Water Corporation `Water Hydrant (WCORP-070)` and `Water Standpipe (WCORP-071)` via WA SLIP / data.wa.gov.au at `data/watercorp-hydrants-perth-hills.geojson` and `data/watercorp-standpipes-perth-hills.geojson`. The full incident-area hydrant layer is visible as blue context points, the standpipe layer is visible as purple context points, and shortlists of nearby records are added to the ranked truck-refill candidates with conservative confidence caveats.

The fake/non-searchable demo entries `Mundaring standpipe` and `Sawyers Creek crossing` have been removed from the active source list.

Google Maps integration is optional. Add a restricted Maps JavaScript API key to `config.js` to enable Google Maps provider mode. Selected-source Google Maps direction links work without a key.

The map now supports manual fire-point placement: click `Set Fire`, then click the map. `Sync Weather` requests current Open-Meteo wind/weather for that fire point and redraws a simple downwind spread projection. Tanker, pumper, aircraft, and first-responder markers are draggable in Leaflet; incident command remains fixed.

The map should still be treated as a prototype layer stack. The fire perimeter, access routes, and water-source records are curated demo data until authoritative agency and water infrastructure feeds are integrated.

## Recommended Product Direction

Build EFRAM as a prototype-quality but realistic web app:

- Use a real interactive map, not a drawn picture.
- Show a real basemap and optional satellite imagery.
- Add official DEA WMS overlays for water observations, plus optional approved fire-intelligence layers later.
- Keep water-source records as curated demo GeoJSON until authoritative water infrastructure feeds are available.
- Make all confidence, freshness, and limitation warnings visible.
- Include offline/cached mode so the demo addresses rural communications.
- Avoid claiming the system is operationally safe for firefighters until validated by emergency services, water authorities, and field testing.

## Initial Development Priorities

1. Move demo source and incident geometry into GeoJSON or structured data modules.
2. Add automated tests for ranking, status classification, and field report updates.
3. Replace prototype route estimates with approved routing data, Google Directions API, or agency routing after licensing and validation.
4. Expand offline support from cached app shell to a cached incident package and local incident-area tiles.
5. Add real feed freshness metadata and data-source confidence handling.
6. Integrate an approved fire-intelligence layer when available.
7. Improve field-device usability on tablets and phones after responder feedback.

## Operational Safety Position

EFRAM should be described as a decision-support prototype. It should not be described as a production firefighter safety system unless the following are completed:

- Agency data-sharing agreements.
- Validation with emergency services.
- Security and privacy review.
- Reliability testing under poor network conditions.
- Field usability testing with responders.
- Clear governance for what data is authoritative.
- Fail-safe behaviour when data is missing, delayed, or contradictory.

## Good Submission Language

"EFRAM supports emergency responders by integrating bushfire alerts, satellite imagery, weather, access conditions, and water-source records into a near-real-time operational map. It ranks firefighting water options by safety, access, availability, suitability, confidence, and community impact so incident teams can make faster, more transparent water-logistics decisions."
