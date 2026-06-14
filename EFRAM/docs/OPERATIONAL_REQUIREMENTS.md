# Operational Requirements And Safety Notes

## Product Role

EFRAM is a decision-support tool for emergency responders. It should help responders make faster and better water-logistics decisions during bushfires, but it should not replace command judgement, official agency procedures, radio communications, or field verification.

## Devices

Likely devices:

- Command post laptop.
- Incident-control tablet.
- Vehicle-mounted tablet.
- Field crew phone.
- Rugged tablet where available.

Design implications:

- Use large touch targets.
- Avoid dense map-only interfaces on phones.
- Keep the ranked action list visible.
- Do not require high bandwidth for basic operation.
- Cache the current incident package.

## Rural Connectivity

First responders in rural areas may communicate using:

- Land mobile radio for voice command.
- Cellular networks where coverage exists.
- Satellite terminals at command posts.
- Starlink or similar low-earth-orbit satellite internet for command/staging areas.
- Vehicle repeaters or portable repeaters.
- Local Wi-Fi around command vehicles.
- Mesh networking for local device-to-device updates.
- Offline field reports that sync later.

## Is Starlink Possible?

Yes, Starlink can be possible as a command-post or staging-area backhaul option, especially where cellular networks are weak. It is less suitable as something every moving firefighter relies on continuously.

EFRAM should be designed so Starlink helps when available but is not required for every action.

Recommended approach:

- Command post uses Starlink/cellular/agency network to refresh live data.
- Devices download a cached incident package.
- Field users keep operating from cached data when offline.
- Field reports are queued locally.
- When a device reconnects to command Wi-Fi, cellular, or satellite-backed network, updates sync.

## Offline Behaviour

EFRAM should support three states:

- Online live: latest available feeds are being refreshed.
- Online degraded: internet exists but some feeds are delayed or unavailable.
- Offline cached: no external updates; app uses the last downloaded incident package.

Offline cached package should include:

- App shell.
- Current incident area.
- Ranked water-source list.
- Source details and confidence.
- Last-known routes and access warnings.
- Basic basemap or offline tiles for the incident area.
- Field report queue.

Important rule:

When offline, EFRAM must clearly show that data may be stale. It should not pretend to have live awareness.

## Data Volume Considerations

The app should avoid downloading huge satellite datasets directly to field phones.

Recommended design:

- Use map tiles and WMS overlays for online visual layers.
- Cache only the local incident area, not all of Australia.
- Store water sources as compact GeoJSON.
- Store field reports as small JSON records.
- Let command/staging devices handle heavier refreshes.
- Use simplified offline tiles for field devices.

Field phones should use:

- Cached vector or raster map tiles for the incident area.
- Compact water-source data.
- Short text recommendations.
- Low-bandwidth report syncing.

## Reliability Requirements

EFRAM should handle:

- Missing feed.
- Slow feed.
- Stale feed.
- Conflicting field reports.
- No internet.
- No map tile access.
- DEA layer unavailable.
- Browser refresh while offline.

The interface should show:

- Last update time.
- Data source.
- Confidence level.
- Offline/cached status.
- Warnings when layers are unavailable.
- Whether the fire point and spread projection are manual, simulated, or weather-synced.
- Clear caveats that the spread projection is not an operational fire-behaviour model.

## Operational Caveats

EFRAM should never present satellite detections as absolute truth.

Examples:

- DEA Water Observations can indicate likely surface water but cannot prove safe access, depth, permission, or pumping suitability.
- Satellite or thermal fire products can support awareness but cannot replace official fireground intelligence.
- Weather station data can differ from local terrain conditions.
- Open-Meteo weather data is useful for prototype wind sync, but should not replace agency fire-weather products or local observations.
- A simple wind-driven spread polygon is only a decision-support visual and must not be treated as a fire prediction for life-safety decisions.
- Open road data may miss locked gates, smoke, fallen trees, or emergency closures.

## Validation Needed Before Real Firefighting Use

Before being relied on in real operations, EFRAM would need:

- Fire agency review.
- Water authority review.
- Field trials.
- Security assessment.
- Privacy and sensitive infrastructure review.
- Data-sharing agreements.
- Defined operational procedures.
- Human factors testing.
- Reliability testing under poor connectivity.

## IEEE Prototype Positioning

For the challenge, describe EFRAM as:

"A realistic near-real-time decision-support prototype for bushfire water logistics."

Avoid saying:

"Firefighters can rely on it in real incidents today."

Better wording:

"EFRAM is designed toward operational readiness by making data freshness, confidence, and limitations visible, while supporting offline use and field verification."
