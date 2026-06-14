# Data Sources And Integration Plan

## Data Strategy

EFRAM should combine official, near-real-time, and field-reported data. The goal is not to show every possible dataset, but to show enough trusted information for responders to compare water options quickly.

Use confidence scores and freshness labels for every data source. If the source is delayed, incomplete, unofficial, or unverified, the interface should say so.

## Priority Data Sources

### Bushfire Alerts And Incident Boundaries

Purpose:

- Locate the active incident.
- Show warnings, watch zones, evacuation areas, and incident status.
- Anchor the map to the correct sector.

Likely sources:

- Emergency WA / DFES public incident information.
- Agency-provided incident feeds if available.
- Manually entered incident boundary for prototype demo if public APIs are unavailable.

Limitations:

- Public alert feeds may not provide detailed fire perimeters.
- Official boundaries can lag behind real fire movement.
- Some operational incident data may not be public.

Prototype approach:

- Use a manually defined demo fire perimeter.
- Design the code so real incident polygons can replace the demo layer later.

### DEA Water Observations

Purpose:

- Identify where surface water is likely present.
- Support checking dams, lakes, rivers, reservoirs, and other surface water bodies.
- Add satellite-derived water context to the water-source ranking model.

Known endpoint:

- DEA WMS capabilities: https://ows.dea.ga.gov.au/?service=WMS&request=GetCapabilities

Useful layer:

- `ga_s2_wo_provisional_3`

Useful style:

- `observations`

Recommended WMS setup:

```js
L.tileLayer.wms("https://ows.dea.ga.gov.au/", {
  layers: "ga_s2_wo_provisional_3",
  styles: "observations",
  format: "image/png",
  transparent: true,
  opacity: 0.55,
  version: "1.3.0",
  attribution: "DEA Water Observations"
});
```

Limitations:

- Satellite water observations can be affected by cloud, smoke, shadows, terrain, and timing.
- Provisional near-real-time products may not be fully validated.
- A satellite-visible water surface does not prove safe access, pumping depth, permissions, or firefighting suitability.

EFRAM use:

- Treat as a supporting signal.
- Increase water confidence when it matches known water-source records.
- Add warning labels when water presence is uncertain or old.

### Optional Fire-Intelligence Or Thermal Layers

Purpose:

- Show approved fire-intelligence or thermal information when a suitable source is available.
- Provide extra situational awareness around active fire areas.
- Help responders see possible risk near routes or water sources.

Possible sources:

- Official fire agency incident intelligence.
- Approved satellite/thermal products.
- Manually entered fire perimeters for the prototype demo.

Limitations:

- Thermal detections are not the same as a confirmed fire perimeter.
- Detections can be delayed by satellite pass timing or agency update cycles.
- Smoke, cloud, sensor resolution, and false positives can affect reliability.
- Do not use thermal layers alone for life-critical decisions.

EFRAM use:

- Show as a layer, not as the only fire truth.
- Penalize water sources or routes near active fire only when combined with other data.
- Label layer recency and uncertainty.

### Weather And Wind

Purpose:

- Show wind direction, wind speed, temperature, humidity, and forecast changes.
- Support risk assessment for access routes and source exposure.

Likely sources:

- Bureau of Meteorology observations and forecasts.
- Fire weather warnings.
- Local weather stations if available.

EFRAM use:

- Recalculate source safety when wind shifts.
- Highlight sources downwind or near predicted fire spread.
- Show weather freshness.
- The prototype can sync current wind speed, wind direction, gusts, humidity, and temperature from Open-Meteo for the active fire point.
- The map draws a simple downwind spread projection for workflow demonstration.

Limitations:

- Local terrain can make conditions different from nearby weather stations.
- Forecast wind shifts may be uncertain.
- The current spread projection is not a formal fire-behaviour model and must not be used for life-critical prediction.

### Roads, Closures, And Access

Purpose:

- Estimate whether a tanker, pumper, aircraft crew, or staging team can reach a source.
- Avoid sending crews toward closed roads, blocked gates, smoke-affected routes, or unsafe tracks.

Likely sources:

- OpenStreetMap for base road geometry.
- Local government road closures.
- Emergency services field reports.
- Manual command-post updates.

EFRAM use:

- Add access score.
- Add route notes.
- Penalize unsealed, narrow, blocked, or fire-exposed routes.

Limitations:

- Public road data can be stale.
- Private gates and farm tracks may not be mapped.
- Conditions change faster than datasets.

### Water Infrastructure Records

Purpose:

- Identify hydrants, standpipes, static tanks, reservoirs, dams, lakes, rivers, and emergency water points.
- Provide known capacity, refill type, access permission, and authority contact.

Likely sources:

- Water authority datasets.
- Local council emergency water-point registers.
- Rural fire service / brigade local knowledge.
- OpenStreetMap as a non-authoritative supplement.
- Field crew reports.

EFRAM use:

- Build the ranked source list.
- Separate known, verified, and suspected sources.
- Store type-specific suitability rules.
- Show official Water Corporation hydrant records as a separate hydrant context layer.
- Add only a small shortlist of nearby hydrants into the ranked water-source list so the card list remains actionable.

Limitations:

- Many authoritative sources may not be public.
- Hydrant and reservoir details can be sensitive.
- Private dams may need permission and may be unavailable.
- A public hydrant coordinate does not prove flow, pressure, fittings, route access, or current operational usability.

Prototype source now included:

- Water Corporation `Water Hydrant (WCORP-070)` from data.wa.gov.au / WA SLIP.
- Water Corporation `Water Standpipe (WCORP-071)` from data.wa.gov.au / WA SLIP.
- The local extract is stored at `data/watercorp-hydrants-perth-hills.geojson`.
- The local standpipe extract is stored at `data/watercorp-standpipes-perth-hills.geojson`.
- The app uses the official hydrant and standpipe layers for location context and converts nearby suitable records into conservative scheme-water candidates.

### Google Maps

Purpose:

- Provide an optional familiar basemap and selected-source route checking.
- Help reviewers cross-check exact coordinates visually.

Prototype approach:

- Google Maps provider mode is optional and requires a Maps JavaScript API key in `config.js`.
- Selected-source direction links use standard Google Maps URLs and work without an API key.
- Leaflet remains the primary default because it supports the DEA WMS overlay directly and keeps the app usable without a Google key.

Limitations:

- Google Maps is a mapping aid, not authoritative fireground routing.
- A Google route can be wrong during smoke, closures, locked gates, fallen trees, or emergency traffic controls.
- Use agency routing, local intelligence, and field reports before operational reliance.

### Field Reports

Purpose:

- Let responders correct the system when real conditions differ from data.
- Capture low water, locked gates, unsafe access, confirmed usability, or new temporary water points.

EFRAM use:

- Field reports should immediately update confidence and ranking.
- Offline reports should be queued and synced when connectivity returns.
- Reports should include time, author/team, location, and confidence.

Limitations:

- Field reports can be wrong under stress.
- Conflicting reports need review or confidence handling.

## Integration Model

EFRAM should not treat all data equally. Use a layered confidence model:

- Official live feed: high confidence when fresh.
- Satellite observation: useful but uncertain, especially with smoke/cloud.
- Infrastructure record: useful but may be outdated.
- Field report: high operational value, but must be timestamped and attributed.
- Open data or volunteered data: useful for discovery, lower authority.

## Data Freshness Labels

Every visible layer or source should show one of:

- Live: updated within expected time window.
- Recent: usable but not live.
- Stale: older than expected.
- Unknown: no timestamp or uncertain source.
- Offline cached: locally stored from previous sync.

## Minimum Data Needed For MVP

For the first working prototype:

- Leaflet/OpenStreetMap basemap.
- Satellite imagery layer.
- DEA Water Observations WMS.
- Water Corporation hydrant layer from WA SLIP.
- Optional Google Maps provider mode when configured.
- Satellite imagery or an approved fire-intelligence layer if available.
- Demo fire perimeter.
- Demo water-source GeoJSON.
- Demo route/access fields.
- Field report updates stored in memory or localStorage.

## Data Needed For Production-Grade System

For a real deployment:

- Agency-approved incident feed.
- Authoritative water infrastructure feed.
- Real road closure feed.
- Weather API access.
- Secure field-user authentication.
- Audit log for decisions and reports.
- Offline tile package.
- Security review for sensitive infrastructure data.
