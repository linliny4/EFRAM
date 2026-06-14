const responseModes = {
  truck: "Truck refill",
  helicopter: "Aircraft pickup",
  pump: "Portable pump",
  staging: "Staging support",
};

const statusLabels = {
  "use-first": "Use First",
  backup: "Backup",
  verify: "Verify",
  avoid: "Avoid",
};

const statusColors = {
  "use-first": "#2f7d4f",
  backup: "#9b6a12",
  verify: "#256a8a",
  avoid: "#b23a2f",
};

const mapCenter = [-31.8915, 116.1645];
const commandPost = { id: "IC", label: "IC", lat: -31.8973, lng: 116.0863, type: "Command" };
const incidentAnchor = { lat: -31.8915, lng: 116.1645 };
const queuedReportsKey = "eframQueuedReports";
const googleApiKeyStorageKey = "eframGoogleMapsApiKey";
const hydrantDataUrl = "data/watercorp-hydrants-perth-hills.geojson";
const standpipeDataUrl = "data/watercorp-standpipes-perth-hills.geojson";
const googleMapsDirectionsBase = "https://www.google.com/maps/dir/?api=1";

const state = {
  mode: "truck",
  online: true,
  queuedReports: 0,
  selectedId: "lake-leschenaultia",
  wind: { direction: "NE", speed: 34 },
  windDegrees: 45,
  fireCenter: { lat: -31.8898, lng: 116.2055 },
  fireRadiusKm: 2,
  sourceRadiusKm: 30,
  visibleSourceCount: 0,
  displayedSourceCount: 0,
  fireSetMode: false,
  fireModelStatus: "Manual",
  weather: {
    temperature: null,
    humidity: null,
    gusts: null,
    updatedAt: null,
  },
  mapFocusRequested: false,
  mapProvider: "leaflet",
  officialHydrantsLoaded: false,
  feed: [
    {
      title: "Incident package refreshed",
      body: "Fire boundary, weather, road access, and water-source records updated.",
      time: "2 min ago",
    },
    {
      title: "Field report received",
      body: "Mahogany Creek tank confirmed usable by sector crew.",
      time: "7 min ago",
    },
    {
      title: "Road access warning",
      body: "Loose gravel and smoke reducing visibility on eastern approach.",
      time: "12 min ago",
    },
  ],
};

const assets = [
  { id: "T1", label: "T1", lat: -31.8944, lng: 116.1098, type: "Tanker" },
  { id: "P2", label: "P2", lat: -31.9016, lng: 116.1289, type: "Pumper" },
  { id: "H1", label: "H1", lat: -31.8612, lng: 116.1855, type: "Helicopter" },
  { id: "R1", label: "R1", lat: -31.8887, lng: 116.1512, type: "First responder" },
  commandPost,
];

let sources = [
  {
    id: "mundaring-standpipe",
    name: "Mundaring standpipe",
    type: "Standpipe",
    lat: -31.9017,
    lng: 116.1661,
    distance: 4.2,
    travel: 12,
    volume: 82,
    refill: "High",
    access: 92,
    safety: 84,
    confidence: 93,
    communityCost: 28,
    depletionRisk: 31,
    lastUpdated: "4 min ago",
    freshness: "Live",
    dataSource: "Water authority record and crew verification",
    route: "Sealed road",
    routePath: [
      [commandPost.lat, commandPost.lng],
      [-31.8987, 116.1164],
      [-31.9009, 116.1448],
      [-31.9017, 116.1661],
    ],
    suitability: { truck: 96, helicopter: 15, pump: 74, staging: 82 },
    reasons: ["sealed road access", "recently verified", "high refill rate"],
    reportLog: ["Confirmed usable by water liaison"],
  },
  {
    id: "lake-leschenaultia",
    name: "Lake Leschenaultia",
    type: "Lake",
    lat: -31.8467,
    lng: 116.2434,
    distance: 6.8,
    travel: 19,
    volume: 88,
    refill: "Natural body",
    access: 62,
    safety: 66,
    confidence: 78,
    communityCost: 42,
    depletionRisk: 18,
    lastUpdated: "24 min ago",
    freshness: "Recent",
    dataSource: "Known waterbody with DEA water-observation support",
    route: "Narrow approach",
    routePath: [
      [commandPost.lat, commandPost.lng],
      [-31.8889, 116.1375],
      [-31.8657, 116.2016],
      [-31.8467, 116.2434],
    ],
    suitability: { truck: 54, helicopter: 87, pump: 66, staging: 50 },
    reasons: ["good aircraft pickup candidate", "approach visibility variable", "public recreation area"],
    reportLog: ["Smoke reported on north approach"],
  },
  {
    id: "farm-dam-41",
    name: "Farm dam 41",
    type: "Farm dam",
    lat: -31.8796,
    lng: 116.2032,
    distance: 3.9,
    travel: 16,
    volume: 61,
    refill: "Medium",
    access: 58,
    safety: 59,
    confidence: 48,
    communityCost: 55,
    depletionRisk: 52,
    lastUpdated: "2 hr ago",
    freshness: "Stale",
    dataSource: "Historic council record; not field verified",
    route: "Unsealed track",
    routePath: [
      [commandPost.lat, commandPost.lng],
      [-31.8919, 116.1322],
      [-31.8841, 116.1747],
      [-31.8796, 116.2032],
    ],
    suitability: { truck: 42, helicopter: 73, pump: 57, staging: 44 },
    reasons: ["close to active flank", "access not verified", "private land"],
    reportLog: ["Historic council record, not field verified"],
  },
  {
    id: "helena-reservoir",
    name: "Helena reservoir",
    type: "Reservoir",
    lat: -31.9514,
    lng: 116.1505,
    distance: 9.4,
    travel: 26,
    volume: 96,
    refill: "Very high",
    access: 80,
    safety: 86,
    confidence: 88,
    communityCost: 78,
    depletionRisk: 12,
    lastUpdated: "18 min ago",
    freshness: "Recent",
    dataSource: "Water authority status feed",
    route: "Controlled access",
    routePath: [
      [commandPost.lat, commandPost.lng],
      [-31.9182, 116.1047],
      [-31.9386, 116.1234],
      [-31.9514, 116.1505],
    ],
    suitability: { truck: 74, helicopter: 70, pump: 61, staging: 86 },
    reasons: ["large supply", "high community importance", "controlled access required"],
    reportLog: ["Water authority status received"],
  },
  {
    id: "mahogany-creek-tank",
    name: "Mahogany Creek tank",
    type: "Static tank",
    lat: -31.9055,
    lng: 116.1372,
    distance: 5.1,
    travel: 15,
    volume: 70,
    refill: "Low",
    access: 81,
    safety: 77,
    confidence: 91,
    communityCost: 22,
    depletionRisk: 66,
    lastUpdated: "7 min ago",
    freshness: "Live",
    dataSource: "Sector crew field report",
    route: "Local road",
    routePath: [
      [commandPost.lat, commandPost.lng],
      [-31.9012, 116.1087],
      [-31.9041, 116.1258],
      [-31.9055, 116.1372],
    ],
    suitability: { truck: 88, helicopter: 5, pump: 68, staging: 76 },
    reasons: ["crew verified", "limited refill rate", "good truck access"],
    reportLog: ["Sector crew confirmed usable"],
  },
  {
    id: "creek-crossing",
    name: "Sawyers Creek crossing",
    type: "Creek",
    lat: -31.8868,
    lng: 116.2148,
    distance: 2.7,
    travel: 22,
    volume: 34,
    refill: "Low",
    access: 38,
    safety: 31,
    confidence: 62,
    communityCost: 18,
    depletionRisk: 72,
    lastUpdated: "38 min ago",
    freshness: "Recent",
    dataSource: "Open map watercourse and older field check",
    route: "At-risk track",
    routePath: [
      [commandPost.lat, commandPost.lng],
      [-31.8905, 116.1396],
      [-31.8892, 116.1832],
      [-31.8868, 116.2148],
    ],
    suitability: { truck: 22, helicopter: 18, pump: 54, staging: 19 },
    reasons: ["close to fire edge", "low water", "route may be cut off"],
    reportLog: ["Water level low during last check"],
  },
];

const firePerimeter = [
  [-31.8697, 116.1748],
  [-31.8568, 116.2076],
  [-31.8724, 116.2351],
  [-31.8969, 116.2307],
  [-31.9076, 116.1991],
  [-31.8941, 116.1762],
];

const fireFront = [
  [-31.8721, 116.2119],
  [-31.8816, 116.2242],
  [-31.8941, 116.2196],
  [-31.9021, 116.2028],
];

const demoHotspots = [
  { lat: -31.8774, lng: 116.2228, label: "Thermal cue A" },
  { lat: -31.8916, lng: 116.2166, label: "Thermal cue B" },
  { lat: -31.9004, lng: 116.1996, label: "Thermal cue C" },
];

let currentFirePerimeter = firePerimeter.map((point) => [...point]);
let currentFireFront = fireFront.map((point) => [...point]);
let predictedSpread = [];

let liveMap = null;
let sourceLayerGroup = null;
let assetLayerGroup = null;
let routeLayerGroup = null;
let hydrantLayerGroup = null;
let standpipeLayerGroup = null;
let hydrantRenderer = null;
let mapLayers = {};
let mapUnavailableNoted = false;
const layerWarnings = new Set();
let officialHydrants = [];
let officialStandpipes = [];
let googleMap = null;
let googleMapLoading = false;
let googleMarkers = [];
let googleRouteLines = [];
let googleFireShapes = [];
let googleHydrantDataLayer = null;
let googleMapsReady = null;

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function distanceKm(a, b) {
  const radius = 6371;
  const latDelta = toRadians(b.lat - a.lat);
  const lngDelta = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);
  const h =
    Math.sin(latDelta / 2) * Math.sin(latDelta / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(lngDelta / 2) * Math.sin(lngDelta / 2);
  return radius * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function destinationPoint(origin, bearingDegrees, distance) {
  const radius = 6371;
  const bearing = toRadians(bearingDegrees);
  const angularDistance = distance / radius;
  const lat1 = toRadians(origin.lat);
  const lng1 = toRadians(origin.lng);
  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(angularDistance) +
      Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(bearing)
  );
  const lng2 =
    lng1 +
    Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(lat1),
      Math.cos(angularDistance) - Math.sin(lat1) * Math.sin(lat2)
    );
  return { lat: (lat2 * 180) / Math.PI, lng: ((lng2 * 180) / Math.PI + 540) % 360 - 180 };
}

function degreesToCompass(degrees) {
  const labels = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return labels[Math.round((((degrees % 360) + 360) % 360) / 45) % 8];
}

function rebuildFireGeometry() {
  const center = state.fireCenter;
  const spreadBearing = (state.windDegrees + 180) % 360;
  const speed = Number(state.wind.speed) || 20;
  const gusts = Number(state.weather.gusts) || speed;
  const humidity = Number(state.weather.humidity) || 35;
  const dryFactor = humidity < 25 ? 1.25 : humidity > 60 ? 0.72 : 1;
  const baseRadius = Number(state.fireRadiusKm) || 2;
  const spreadDistance = (baseRadius + clamp(speed * 0.045 + gusts * 0.025, 0.7, 6)) * dryFactor;
  const flankDistance = Math.max(baseRadius * 0.65, spreadDistance * 0.34);
  const backDistance = Math.max(baseRadius * 0.35, spreadDistance * 0.18);

  const head = destinationPoint(center, spreadBearing, spreadDistance);
  const left = destinationPoint(center, spreadBearing - 55, flankDistance);
  const right = destinationPoint(center, spreadBearing + 55, flankDistance);
  const back = destinationPoint(center, spreadBearing + 180, backDistance);
  const frontLeft = destinationPoint(center, spreadBearing - 25, spreadDistance * 0.72);
  const frontRight = destinationPoint(center, spreadBearing + 25, spreadDistance * 0.72);

  currentFirePerimeter = [
    [left.lat, left.lng],
    [frontLeft.lat, frontLeft.lng],
    [head.lat, head.lng],
    [frontRight.lat, frontRight.lng],
    [right.lat, right.lng],
    [back.lat, back.lng],
  ];
  currentFireFront = [
    [frontLeft.lat, frontLeft.lng],
    [head.lat, head.lng],
    [frontRight.lat, frontRight.lng],
  ];
  predictedSpread = [
    [left.lat, left.lng],
    [head.lat, head.lng],
    [right.lat, right.lng],
  ];
}

function formatHydrantName(name, fallbackId) {
  const clean = String(name || `Water Corporation hydrant ${fallbackId || ""}`)
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
  return clean.replace(/\b\w/g, (char) => char.toUpperCase()).replace(/^Hydrant\b/, "Water Corp hydrant");
}

function makeGoogleDirectionsUrl(source) {
  const origin = `${commandPost.lat},${commandPost.lng}`;
  const destination = `${source.lat},${source.lng}`;
  return `${googleMapsDirectionsBase}&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(
    destination
  )}&travelmode=driving`;
}

function makeGoogleSearchUrl(point) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${point.lat},${point.lng}`)}`;
}

function getMapFocusPoint() {
  const selected = getSelected();
  if (selected) return selected;
  return {
    id: "current-fire",
    name: "Current fire point",
    lat: state.fireCenter.lat,
    lng: state.fireCenter.lng,
  };
}

function openGoogleMapsView() {
  const focus = getMapFocusPoint();
  window.open(makeGoogleSearchUrl(focus), "_blank", "noopener");
  addFeed("Google Maps opened", `${focus.name || "Selected point"} opened in Google Maps.`);
  renderFeed();
}

function inferHydrantAccess(distance) {
  if (distance <= 3.5) return 86;
  if (distance <= 6) return 78;
  if (distance <= 9) return 70;
  return 62;
}

function hydrantRoutePath(source) {
  const midLat = (commandPost.lat + source.lat) / 2;
  const midLng = (commandPost.lng + source.lng) / 2;
  return [
    [commandPost.lat, commandPost.lng],
    [midLat + 0.004, midLng - 0.004],
    [source.lat, source.lng],
  ];
}

function hydrantFeatureToPoint(feature) {
  if (!feature.geometry || !Array.isArray(feature.geometry.coordinates)) return null;
  const [lng, lat] = feature.geometry.coordinates;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const props = feature.properties || {};
  return {
    id: String(props.id || props.objectid || `${lat},${lng}`),
    objectid: props.objectid,
    name: formatHydrantName(props.sap_name, props.id || props.objectid),
    lat,
    lng,
    state: props.state || "Unknown",
    network: props.network || "Water Corporation scheme network",
    nominalDiameter: props.nominal_diameter || "",
    realDiameter: props.real_diameter || "",
    lastMaintenanceDate: props.last_maintenance_date || "",
  };
}

function hydrantPointToSource(point) {
  const distance = distanceKm(incidentAnchor, point);
  const travel = Math.max(6, Math.round(distance * 3.1 + 5));
  const access = inferHydrantAccess(distance);
  const safety = distance < 1.4 ? 58 : distance < 3.2 ? 72 : 80;
  const source = {
    id: `watercorp-hydrant-${point.id}`,
    name: point.name,
    type: "Scheme hydrant",
    lat: point.lat,
    lng: point.lng,
    distance: Number(distance.toFixed(1)),
    travel,
    volume: 58,
    refill: "Scheme hydrant",
    access,
    safety,
    confidence: 86,
    communityCost: 34,
    depletionRisk: 24,
    lastUpdated: "Water Corp monthly dataset",
    freshness: "Official",
    dataSource: "Water Corporation Water Hydrant (WCORP-070) via WA SLIP",
    route: "Google Maps route check advised",
    routePath: [],
    suitability: { truck: 88, helicopter: 0, pump: 54, staging: 64 },
    reasons: [
      "official Water Corporation hydrant coordinate",
      "scheme-water candidate for truck refill",
      "flow, pressure, fittings, and access require agency or field confirmation",
    ],
    reportLog: ["Loaded from Water Corporation public hydrant dataset"],
    authorityUrl: "https://catalogue.data.wa.gov.au/dataset/water-hydrant",
    googleMapsUrl: "",
    sourceKind: "official-hydrant",
  };
  source.routePath = hydrantRoutePath(source);
  source.googleMapsUrl = makeGoogleDirectionsUrl(source);
  return source;
}

function standpipeFeatureToPoint(feature) {
  if (!feature.geometry || !Array.isArray(feature.geometry.coordinates)) return null;
  const [lng, lat] = feature.geometry.coordinates;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const props = feature.properties || {};
  return {
    id: String(props.id || props.objectid || `${lat},${lng}`),
    objectid: props.objectid,
    name: `Water Corp standpipe ${props.id || props.objectid || ""}`.trim(),
    lat,
    lng,
    state: props.state || "Unknown",
    network: props.network || "Water Corporation scheme network",
    nominalSize: props.nominal_size || props.diameter || "Unknown",
    type: props.type || "Unknown",
    backFlowDevice: props.back_flow_device || "Unknown",
  };
}

function standpipePointToSource(point) {
  const distance = distanceKm(incidentAnchor, point);
  const travel = Math.max(7, Math.round(distance * 3 + 6));
  const sizeNumber = Number(point.nominalSize);
  const volume = Number.isFinite(sizeNumber) ? clamp(62 + sizeNumber / 4, 62, 92) : 70;
  const access = point.state === "Existing" ? 78 : 45;
  const source = {
    id: `watercorp-standpipe-${point.id}`,
    name: point.name,
    type: "Bulk standpipe",
    lat: point.lat,
    lng: point.lng,
    distance: Number(distance.toFixed(1)),
    travel,
    volume,
    refill: `${point.nominalSize} mm standpipe`,
    access,
    safety: distance < 1.4 ? 62 : 82,
    confidence: point.state === "Existing" ? 84 : 45,
    communityCost: 30,
    depletionRisk: 20,
    lastUpdated: "Water Corp monthly dataset",
    freshness: "Official",
    dataSource: "Water Corporation Water Standpipe (WCORP-071) via WA SLIP",
    route: "Google Maps route check advised",
    routePath: [],
    suitability: { truck: 94, helicopter: 0, pump: 58, staging: 78 },
    reasons: [
      "official Water Corporation standpipe coordinate",
      "bulk-water access point candidate for tanker refill",
      "availability, fittings, card/access rules, and route safety require confirmation",
    ],
    reportLog: [`Loaded from Water Corporation public standpipe dataset; state ${point.state}`],
    authorityUrl: "https://catalogue.data.wa.gov.au/dataset/water-standpipe",
    googleMapsUrl: "",
    sourceKind: "official-standpipe",
  };
  source.routePath = hydrantRoutePath(source);
  source.googleMapsUrl = makeGoogleDirectionsUrl(source);
  return source;
}

function chooseRankedHydrantSources(points, limit = 30) {
  const seenStreet = new Set();
  const candidates = points
    .filter((point) => point.state === "Existing")
    .map((point) => ({ point, distance: distanceKm(state.fireCenter, point) }))
    .filter((candidate) => candidate.distance <= 11)
    .sort((a, b) => a.distance - b.distance);

  const selected = [];
  candidates.forEach((candidate) => {
    const streetKey = candidate.point.name.replace(/\s+H\d+\b.*$/i, "").replace(/\d+/g, "").trim();
    if (seenStreet.has(streetKey) && selected.length < limit - 2) return;
    seenStreet.add(streetKey);
    selected.push(candidate.point);
  });

  return selected.slice(0, limit).map(hydrantPointToSource);
}

function chooseRankedStandpipeSources(points, limit = 12) {
  return points
    .filter((point) => point.state === "Existing")
    .map((point) => ({ point, distance: distanceKm(state.fireCenter, point) }))
    .filter((candidate) => candidate.distance <= 65)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
    .map((candidate) => standpipePointToSource(candidate.point));
}

function hydrateOfficialSourcePool() {
  const hydrantSources = officialHydrants.filter((point) => point.state === "Existing").map(hydrantPointToSource);
  const standpipeSources = officialStandpipes.filter((point) => point.state === "Existing").map(standpipePointToSource);
  sources = sources
    .filter((source) => source.sourceKind !== "official-hydrant" && source.sourceKind !== "official-standpipe")
    .concat(standpipeSources, hydrantSources);
  return { hydrantCount: hydrantSources.length, standpipeCount: standpipeSources.length };
}

function removeKnownPlaceholderSources() {
  sources = sources.filter((source) => !["mundaring-standpipe", "creek-crossing"].includes(source.id));
}

function activeResponseAssets() {
  return assets.filter((asset) => asset.id !== "IC");
}

function closestResponseDistanceKm(source) {
  const distances = activeResponseAssets().map((asset) => distanceKm(asset, source));
  return distances.length ? Math.min(...distances) : distanceKm(commandPost, source);
}

function sourceWithinOperationalRadius(source) {
  const fireDistance = distanceKm(state.fireCenter, source);
  const unitDistance = closestResponseDistanceKm(source);
  const radius = Number(state.sourceRadiusKm) || 30;
  if (fireDistance <= radius) return true;
  if (unitDistance <= radius && source.volume >= 80) return true;
  if (unitDistance <= radius && ["Lake", "Reservoir", "Bulk standpipe"].includes(source.type)) return true;
  return false;
}

function enrichSourceForCurrentIncident(source) {
  const fireDistance = distanceKm(state.fireCenter, source);
  const unitDistance = closestResponseDistanceKm(source);
  const travel = Math.max(4, Math.round(unitDistance * 3 + 4));
  const fireExposurePenalty = fireDistance < state.fireRadiusKm + 0.7 ? 42 : fireDistance < state.fireRadiusKm + 2 ? 22 : 0;
  const accessPenalty = fireDistance < state.fireRadiusKm + 1.5 ? 12 : 0;
  const safety = clamp(source.safety - fireExposurePenalty);
  const access = clamp(source.access - accessPenalty);

  return {
    ...source,
    distance: Number(fireDistance.toFixed(1)),
    unitDistance: Number(unitDistance.toFixed(1)),
    travel,
    safety,
    access,
    routePath: hydrantRoutePath(source),
    incidentNotes: [
      `Distance to fire: ${fireDistance.toFixed(1)} km`,
      `Closest response unit: ${unitDistance.toFixed(1)} km`,
      fireExposurePenalty ? "fire exposure is reducing source safety score" : "outside immediate fire exposure buffer",
    ],
  };
}

function calculateScore(source) {
  const proximity = clamp(100 - source.distance * 8);
  const travelPenalty = clamp(source.travel * 1.6, 0, 48);
  const suitability = source.suitability[state.mode] || 0;
  let total =
    proximity * 0.15 +
    source.volume * 0.16 +
    source.access * 0.16 +
    source.safety * 0.17 +
    suitability * 0.15 +
    source.confidence * 0.13 -
    source.communityCost * 0.05 -
    source.depletionRisk * 0.05 -
    travelPenalty * 0.08;
  if (suitability < 25) total -= 24;
  else if (suitability < 50) total -= 10;
  return Math.round(clamp(total));
}

function classify(source, score) {
  if (source.safety < 38 || source.access < 35 || score < 36) return "avoid";
  if (source.confidence < 58 || source.access < 55) return "verify";
  if (score >= 72) return "use-first";
  return "backup";
}

function labelFor(status) {
  return statusLabels[status];
}

function getRankedSources() {
  const ranked = sources
    .filter(sourceWithinOperationalRadius)
    .map(enrichSourceForCurrentIncident)
    .map((source) => {
      const score = calculateScore(source);
      const status = classify(source, score);
      return { ...source, score, status };
    })
    .sort((a, b) => b.score - a.score);
  state.visibleSourceCount = ranked.length;
  const displayed = ranked.slice(0, 80);
  state.displayedSourceCount = displayed.length;
  return displayed;
}

function getSelected() {
  const ranked = getRankedSources();
  return ranked.find((source) => source.id === state.selectedId) || ranked[0] || null;
}

function selectSource(id) {
  state.selectedId = id;
  state.mapFocusRequested = true;
  render();
}

function buildFireIntelLayer() {
  const group = L.layerGroup();
  L.circleMarker([state.fireCenter.lat, state.fireCenter.lng], {
    radius: 7,
    color: "#ffffff",
    weight: 2,
    fillColor: "#b23a2f",
    fillOpacity: 1,
  })
    .bindTooltip("Current fire point: set manually or update from map click")
    .addTo(group);

  L.circle([state.fireCenter.lat, state.fireCenter.lng], {
    radius: state.fireRadiusKm * 1000,
    color: "#b23a2f",
    weight: 1,
    fillColor: "#b23a2f",
    fillOpacity: 0.07,
  })
    .bindTooltip(`Manual fire size: ${state.fireRadiusKm.toFixed(1)} km radius`)
    .addTo(group);

  L.polygon(currentFirePerimeter, {
    color: "#b23a2f",
    weight: 2,
    fillColor: "#d8682b",
    fillOpacity: 0.16,
    dashArray: "7 5",
  })
    .bindTooltip("Demo fire perimeter: manual incident boundary")
    .addTo(group);

  L.polyline(currentFireFront, {
    color: "#b23a2f",
    weight: 5,
    opacity: 0.88,
  })
    .bindTooltip("Demo active fire front: validate with command intelligence")
    .addTo(group);

  if (predictedSpread.length) {
    L.polygon(predictedSpread, {
      color: "#7b2f19",
      weight: 2,
      fillColor: "#b25f2f",
      fillOpacity: 0.18,
      dashArray: "4 4",
    })
      .bindTooltip("Prototype spread projection from wind/weather; validate operationally")
      .addTo(group);
  }

  demoHotspots.forEach((point) => {
    L.circleMarker([point.lat, point.lng], {
      radius: 6,
      color: "#ffffff",
      weight: 2,
      fillColor: "#d8682b",
      fillOpacity: 0.95,
    })
      .bindTooltip(`${point.label}: demo fire-intelligence cue`)
      .addTo(group);
  });

  return group;
}

function refreshFireIntelLayer() {
  if (!window.L || !mapLayers.fireIntel || !liveMap) return;
  const wasVisible = liveMap.hasLayer(mapLayers.fireIntel);
  if (wasVisible) liveMap.removeLayer(mapLayers.fireIntel);
  mapLayers.fireIntel = buildFireIntelLayer();
  if (wasVisible || document.querySelector('[data-layer-toggle="fireIntel"]')?.checked) {
    mapLayers.fireIntel.addTo(liveMap);
  }
}

function refreshOperationalLayers() {
  renderOfficialHydrantLayer();
  renderOfficialStandpipeLayer();
  refreshFireIntelLayer();
  syncAllLayerToggles();
}

function renderOfficialHydrantLayer() {
  if (!hydrantLayerGroup || !window.L) return;
  hydrantLayerGroup.clearLayers();

  officialHydrants.filter(sourceWithinOperationalRadius).forEach((hydrant) => {
    L.circleMarker([hydrant.lat, hydrant.lng], {
      renderer: hydrantRenderer,
      radius: 3.5,
      color: "#ffffff",
      weight: 1,
      fillColor: "#1d77b7",
      fillOpacity: 0.78,
      opacity: 0.95,
    })
      .bindTooltip(`${hydrant.name}<br>Water Corporation hydrant record`, { direction: "top" })
      .addTo(hydrantLayerGroup);
  });
}

function renderOfficialStandpipeLayer() {
  if (!standpipeLayerGroup || !window.L) return;
  standpipeLayerGroup.clearLayers();

  officialStandpipes.filter(sourceWithinOperationalRadius).forEach((standpipe) => {
    L.circleMarker([standpipe.lat, standpipe.lng], {
      radius: 6,
      color: "#ffffff",
      weight: 2,
      fillColor: "#7b4ca0",
      fillOpacity: 0.9,
      opacity: 1,
    })
      .bindTooltip(`${standpipe.name}<br>Water Corporation standpipe record`, { direction: "top" })
      .addTo(standpipeLayerGroup);
  });
}

function showMapFallback(message) {
  const fallback = document.getElementById("mapFallback");
  const mapEl = document.getElementById("liveMap");
  if (fallback) {
    fallback.hidden = false;
    fallback.textContent = message;
  }
  if (mapEl) {
    mapEl.setAttribute("aria-hidden", "true");
  }
}

function showLayerWarning(key, label) {
  if (layerWarnings.has(key)) return;
  layerWarnings.add(key);
  addFeed("Layer warning", `${label} could not load all tiles. Continue using cached data and field verification.`);
  renderFeed();
}

function formatScaleDistance(km) {
  if (!Number.isFinite(km) || km <= 0) return "n/a";
  const meters = km * 1000;
  if (meters < 1000) return `${Math.max(1, Math.round(meters))} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

function updateMapScaleReadout() {
  const readout = document.getElementById("mapScaleReadout");
  if (!readout) return;

  let scaleKm = null;
  const samplePixels = 100;

  if (state.mapProvider === "google" && googleMap) {
    const center = googleMap.getCenter();
    const zoom = googleMap.getZoom();
    const lat = center ? center.lat() : state.fireCenter.lat;
    if (Number.isFinite(lat) && Number.isFinite(zoom)) {
      const metersPerPixel = (156543.03392 * Math.cos(toRadians(lat))) / 2 ** zoom;
      scaleKm = (metersPerPixel * samplePixels) / 1000;
    }
  } else if (liveMap && liveMap.getContainer() && !liveMap.getContainer().hidden) {
    const size = liveMap.getSize();
    if (size.x > samplePixels && size.y > 0) {
      const center = liveMap.latLngToContainerPoint(liveMap.getCenter());
      const left = liveMap.containerPointToLatLng([center.x - samplePixels / 2, center.y]);
      const right = liveMap.containerPointToLatLng([center.x + samplePixels / 2, center.y]);
      scaleKm = distanceKm({ lat: left.lat, lng: left.lng }, { lat: right.lat, lng: right.lng });
    }
  }

  readout.textContent = `100 px ~ ${formatScaleDistance(scaleKm)}`;
  readout.title = "Approximate map scale at the current zoom level";
}

function addTileWarnings() {
  const tileLayers = [
    ["osm", "Roads and places"],
    ["satellite", "Satellite imagery"],
    ["deaWater", "DEA Water Observations"],
  ];

  tileLayers.forEach(([key, label]) => {
    if (mapLayers[key]) {
      mapLayers[key].on("tileerror", () => showLayerWarning(key, label));
    }
  });
}

function syncLayerToggle(input) {
  if (!liveMap) return;
  const layer = mapLayers[input.dataset.layerToggle];
  if (!layer) return;

  if (input.checked && !liveMap.hasLayer(layer)) {
    layer.addTo(liveMap);
  } else if (!input.checked && liveMap.hasLayer(layer)) {
    liveMap.removeLayer(layer);
  }
}

function syncAllLayerToggles() {
  document.querySelectorAll("[data-layer-toggle]").forEach((input) => syncLayerToggle(input));
}

function bindLayerToggles() {
  document.querySelectorAll("[data-layer-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      syncLayerToggle(input);
      if (state.mapProvider === "google") render();
    });
    syncLayerToggle(input);
  });
}

function getIncidentBounds() {
  return L.latLngBounds([
    ...sources.map((source) => [source.lat, source.lng]),
    ...assets.map((asset) => [asset.lat, asset.lng]),
    ...currentFirePerimeter,
    ...predictedSpread,
  ]);
}

function fitIncidentBounds() {
  if (!liveMap) return;
  liveMap.fitBounds(getIncidentBounds(), {
    paddingTopLeft: [40, 36],
    paddingBottomRight: [40, 42],
    maxZoom: 12,
  });
}

function setFireCenter(lat, lng, source = "Manual") {
  state.fireCenter = { lat, lng };
  state.fireSetMode = false;
  state.fireModelStatus = source;
  rebuildFireGeometry();
  refreshOperationalLayers();
  addFeed("Fire point updated", `Active fire point moved to ${lat.toFixed(4)}, ${lng.toFixed(4)}.`);
  render();
}

async function syncWeather() {
  const { lat, lng } = state.fireCenter;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(5)}&longitude=${lng.toFixed(
    5
  )}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kmh&timezone=auto`;

  state.fireModelStatus = "Syncing";
  updateStatusText();

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) throw new Error(`Weather request failed with ${response.status}`);
    const data = await response.json();
    const current = data.current || {};
    const windDegrees = Number(current.wind_direction_10m);
    const windSpeed = Number(current.wind_speed_10m);
    const gusts = Number(current.wind_gusts_10m);

    if (Number.isFinite(windDegrees)) state.windDegrees = windDegrees;
    if (Number.isFinite(windSpeed)) {
      state.wind = {
        direction: degreesToCompass(windDegrees),
        speed: Math.round(windSpeed),
      };
    }
    state.weather = {
      temperature: Number.isFinite(Number(current.temperature_2m)) ? Number(current.temperature_2m) : null,
      humidity: Number.isFinite(Number(current.relative_humidity_2m)) ? Number(current.relative_humidity_2m) : null,
      gusts: Number.isFinite(gusts) ? Math.round(gusts) : null,
      updatedAt: current.time || new Date().toISOString(),
    };
    state.fireModelStatus = "Weather synced";
    rebuildFireGeometry();
    refreshOperationalLayers();
    addFeed(
      "Weather synced",
      `Open-Meteo wind ${state.wind.direction} ${state.wind.speed} km/h, gust ${state.weather.gusts || "n/a"} km/h.`
    );
    render();
  } catch (error) {
    state.fireModelStatus = "Manual";
    addFeed("Weather sync unavailable", "Live weather could not be loaded; using the current manual/simulated wind.");
    render();
  }
}

function initMap() {
  if (liveMap) return true;

  if (!window.L) {
    showMapFallback("Map library unavailable. The ranking tools still work, but live map layers need network access.");
    if (!mapUnavailableNoted) {
      mapUnavailableNoted = true;
      addFeed("Map unavailable", "Leaflet did not load. Open with network access to view live map layers.");
    }
    return false;
  }

  liveMap = L.map("liveMap", {
    center: mapCenter,
    zoom: 12,
    minZoom: 10,
    zoomControl: false,
  });

  L.control.zoom({ position: "topright" }).addTo(liveMap);
  L.control.scale({ metric: true, imperial: false, position: "bottomleft" }).addTo(liveMap);
  liveMap.on("zoomend moveend resize", updateMapScaleReadout);

  mapLayers = {
    osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }),
    satellite: L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        opacity: 0.9,
        attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics, and the GIS user community",
      }
    ),
    deaWater: L.tileLayer.wms("https://ows.dea.ga.gov.au/", {
      layers: "ga_s2_wo_provisional_3",
      styles: "observations",
      format: "image/png",
      transparent: true,
      opacity: 0.55,
      version: "1.3.0",
      attribution: "DEA Water Observations",
    }),
    fireIntel: buildFireIntelLayer(),
  };

  hydrantRenderer = L.canvas({ padding: 0.4 });
  routeLayerGroup = L.layerGroup().addTo(liveMap);
  assetLayerGroup = L.layerGroup().addTo(liveMap);
  sourceLayerGroup = L.layerGroup().addTo(liveMap);
  hydrantLayerGroup = L.layerGroup();
  standpipeLayerGroup = L.layerGroup();
  mapLayers.officialHydrants = hydrantLayerGroup;
  mapLayers.officialStandpipes = standpipeLayerGroup;
  renderOfficialHydrantLayer();
  renderOfficialStandpipeLayer();

  addTileWarnings();
  bindLayerToggles();

  fitIncidentBounds();
  setTimeout(() => {
    liveMap.invalidateSize();
    fitIncidentBounds();
    updateMapScaleReadout();
  }, 100);

  liveMap.on("click", (event) => {
    if (!state.fireSetMode) return;
    setFireCenter(event.latlng.lat, event.latlng.lng, "Manual");
  });
  updateMapScaleReadout();
  return true;
}

function createSourceIcon(source) {
  return L.divIcon({
    className: "efram-source-marker",
    html: `<div class="efram-source-icon ${source.status} ${
      source.id === state.selectedId ? "selected" : ""
    }">${source.score}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}

function createAssetIcon(asset) {
  return L.divIcon({
    className: "efram-asset-marker",
    html: `<div class="efram-asset-icon">${asset.label}</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function renderRoutes(ranked) {
  routeLayerGroup.clearLayers();
  ranked.forEach((source) => {
    const selected = source.id === state.selectedId;
    L.polyline(source.routePath, {
      color: statusColors[source.status],
      weight: selected ? 5 : 2,
      opacity: selected ? 0.85 : 0.2,
      dashArray: source.access < 55 ? "5 5" : null,
    })
      .bindTooltip(`${source.name} route: ${source.route}`)
      .addTo(routeLayerGroup);
  });
}

function getGoogleMapsConfig() {
  const config = window.EFRAM_CONFIG || {};
  let savedKey = "";
  try {
    savedKey = localStorage.getItem(googleApiKeyStorageKey) || "";
  } catch (error) {
    savedKey = "";
  }
  return { ...config, googleMapsApiKey: savedKey || config.googleMapsApiKey || "" };
}

function hasGoogleMapsKey() {
  return Boolean(String(getGoogleMapsConfig().googleMapsApiKey || "").trim());
}

function updateGoogleKeyStatus() {
  const status = document.getElementById("googleKeyStatus");
  const input = document.getElementById("googleApiKeyInput");
  if (!status || !input) return;

  if (hasGoogleMapsKey()) {
    status.textContent = "Google Maps key saved locally. Click Google Maps to switch provider.";
    input.placeholder = "Saved locally";
  } else {
    status.textContent = "Embedded Google provider needs a restricted Maps JavaScript API key. Use Open Google Maps for a no-key Google view.";
    input.placeholder = "Paste restricted browser key";
  }
}

function saveGoogleApiKey() {
  const input = document.getElementById("googleApiKeyInput");
  const key = String(input?.value || "").trim();
  if (!key) {
    addFeed("Google key missing", "Paste a restricted Google Maps JavaScript API key before saving.");
    renderFeed();
    input?.focus();
    return;
  }

  try {
    localStorage.setItem(googleApiKeyStorageKey, key);
    if (input) input.value = "";
    googleMapsReady = null;
    addFeed("Google key saved", "Google Maps provider can now be loaded for this browser.");
    updateGoogleKeyStatus();
    renderFeed();
  } catch (error) {
    addFeed("Google key not saved", "Browser storage blocked the Google Maps key.");
    renderFeed();
  }
}

function clearGoogleApiKey() {
  try {
    localStorage.removeItem(googleApiKeyStorageKey);
  } catch (error) {
    // Ignore storage errors; the visible status below is still useful.
  }
  googleMapsReady = null;
  if (state.mapProvider === "google") state.mapProvider = "leaflet";
  setMapProviderVisibility();
  updateProviderButtons();
  updateGoogleKeyStatus();
  addFeed("Google key cleared", "Leaflet is active. Google Maps provider needs a key to reload.");
  render();
}

function setMapProviderVisibility() {
  const leafletEl = document.getElementById("liveMap");
  const googleEl = document.getElementById("googleMap");
  if (leafletEl) leafletEl.hidden = state.mapProvider === "google";
  if (googleEl) googleEl.hidden = state.mapProvider !== "google";
  requestAnimationFrame(updateMapScaleReadout);
}

function updateProviderButtons() {
  const googleReady = hasGoogleMapsKey();
  document.querySelectorAll("[data-map-provider]").forEach((button) => {
    button.classList.toggle("active", button.dataset.mapProvider === state.mapProvider);
    if (button.dataset.mapProvider === "google") {
      button.title = googleReady
        ? "Use Google Maps with operational overlays"
        : "Embedded Google provider needs a restricted Maps JavaScript API key. Use Open Google Maps for a no-key Google view.";
    }
  });
  updateGoogleKeyStatus();
}

function loadGoogleMapsApi() {
  if (window.google && window.google.maps) return Promise.resolve(true);
  if (googleMapsReady) return googleMapsReady;

  const config = getGoogleMapsConfig();
  const apiKey = String(config.googleMapsApiKey || "").trim();
  if (!apiKey) return Promise.reject(new Error("Google Maps API key missing"));

  googleMapLoading = true;
  googleMapsReady = new Promise((resolve, reject) => {
    const callbackName = "__eframGoogleMapsReady";
    window[callbackName] = () => {
      googleMapLoading = false;
      resolve(true);
      delete window[callbackName];
    };

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly&callback=${callbackName}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      googleMapLoading = false;
      reject(new Error("Google Maps script failed to load"));
      delete window[callbackName];
    };
    document.head.appendChild(script);
  });

  return googleMapsReady;
}

function clearGoogleMapObjects() {
  googleMarkers.forEach((marker) => marker.setMap(null));
  googleRouteLines.forEach((line) => line.setMap(null));
  googleFireShapes.forEach((shape) => shape.setMap(null));
  googleMarkers = [];
  googleRouteLines = [];
  googleFireShapes = [];

  if (googleHydrantDataLayer) {
    googleHydrantDataLayer.forEach((feature) => googleHydrantDataLayer.remove(feature));
  }
}

function initGoogleMap() {
  if (googleMap || !(window.google && window.google.maps)) return Boolean(googleMap);
  const config = getGoogleMapsConfig();
  googleMap = new google.maps.Map(document.getElementById("googleMap"), {
    center: { lat: mapCenter[0], lng: mapCenter[1] },
    zoom: 12,
    mapId: config.googleMapId || "DEMO_MAP_ID",
    mapTypeControl: true,
    streetViewControl: false,
    fullscreenControl: true,
  });
  googleHydrantDataLayer = new google.maps.Data({ map: googleMap });
  googleHydrantDataLayer.setStyle({
    icon: {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 3,
      fillColor: "#1d77b7",
      fillOpacity: 0.78,
      strokeColor: "#ffffff",
      strokeWeight: 1,
    },
    clickable: false,
  });
  googleMap.addListener("zoom_changed", updateMapScaleReadout);
  googleMap.addListener("idle", updateMapScaleReadout);
  return true;
}

function renderGoogleHydrants() {
  if (!googleHydrantDataLayer || !officialHydrants.length) return;
  googleHydrantDataLayer.forEach((feature) => googleHydrantDataLayer.remove(feature));
  const hydrantsEnabled = document.querySelector('[data-layer-toggle="officialHydrants"]')?.checked;
  if (!hydrantsEnabled) return;
  googleHydrantDataLayer.addGeoJson({
    type: "FeatureCollection",
    features: officialHydrants.map((hydrant) => ({
      type: "Feature",
      properties: { name: hydrant.name },
      geometry: { type: "Point", coordinates: [hydrant.lng, hydrant.lat] },
    })),
  });
}

function renderGoogleMap(ranked, selected) {
  setMapProviderVisibility();
  if (!(window.google && window.google.maps) || !initGoogleMap()) {
    if (!googleMapLoading) {
      addFeed("Google Maps loading", "Waiting for Google Maps JavaScript API to become available.");
      renderFeed();
    }
    return;
  }

  clearGoogleMapObjects();
  renderGoogleHydrants();

  googleFireShapes.push(
    new google.maps.Polygon({
      map: googleMap,
      paths: currentFirePerimeter.map(([lat, lng]) => ({ lat, lng })),
      strokeColor: "#b23a2f",
      strokeOpacity: 0.9,
      strokeWeight: 2,
      fillColor: "#d8682b",
      fillOpacity: 0.16,
    })
  );
  googleFireShapes.push(
    new google.maps.Polyline({
      map: googleMap,
      path: currentFireFront.map(([lat, lng]) => ({ lat, lng })),
      strokeColor: "#b23a2f",
      strokeOpacity: 0.88,
      strokeWeight: 5,
    })
  );

  googleFireShapes.push(
    new google.maps.Marker({
      map: googleMap,
      position: { lat: state.fireCenter.lat, lng: state.fireCenter.lng },
      title: "Current fire point",
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: "#b23a2f",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2,
      },
    })
  );

  if (predictedSpread.length) {
    googleFireShapes.push(
      new google.maps.Polygon({
        map: googleMap,
        paths: predictedSpread.map(([lat, lng]) => ({ lat, lng })),
        strokeColor: "#7b2f19",
        strokeOpacity: 0.85,
        strokeWeight: 2,
        fillColor: "#b25f2f",
        fillOpacity: 0.18,
      })
    );
  }

  ranked.forEach((source) => {
    const selectedSource = source.id === state.selectedId;
    const route = new google.maps.Polyline({
      map: googleMap,
      path: source.routePath.map(([lat, lng]) => ({ lat, lng })),
      strokeColor: statusColors[source.status],
      strokeOpacity: selectedSource ? 0.85 : 0.22,
      strokeWeight: selectedSource ? 5 : 2,
    });
    googleRouteLines.push(route);

    const marker = new google.maps.Marker({
      map: googleMap,
      position: { lat: source.lat, lng: source.lng },
      label: { text: String(source.score), color: "#ffffff", fontWeight: "700" },
      title: `${source.name}: ${labelFor(source.status)}, score ${source.score}`,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: selectedSource ? 14 : 11,
        fillColor: statusColors[source.status],
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: selectedSource ? 4 : 3,
      },
    });
    marker.addListener("click", () => selectSource(source.id));
    googleMarkers.push(marker);
  });

  const standpipesEnabled = document.querySelector('[data-layer-toggle="officialStandpipes"]')?.checked;
  if (standpipesEnabled) {
    officialStandpipes.forEach((standpipe) => {
      googleMarkers.push(
        new google.maps.Marker({
          map: googleMap,
          position: { lat: standpipe.lat, lng: standpipe.lng },
          title: standpipe.name,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 6,
            fillColor: "#7b4ca0",
            fillOpacity: 0.9,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          },
        })
      );
    });
  }

  assets.forEach((asset) => {
    const marker = new google.maps.Marker({
      map: googleMap,
      position: { lat: asset.lat, lng: asset.lng },
      label: { text: asset.label, color: "#ffffff", fontWeight: "700" },
      title: `${asset.type} ${asset.id}`,
      draggable: asset.id !== "IC",
    });
    if (asset.id !== "IC") {
      marker.addListener("dragend", () => {
        const position = marker.getPosition();
        asset.lat = position.lat();
        asset.lng = position.lng();
        addFeed("Unit moved", `${asset.type} ${asset.id} moved to ${asset.lat.toFixed(4)}, ${asset.lng.toFixed(4)}.`);
        render();
      });
    }
    googleMarkers.push(marker);
  });

  if (state.mapFocusRequested && selected) {
    googleMap.panTo({ lat: selected.lat, lng: selected.lng });
    state.mapFocusRequested = false;
  } else if (selected) {
    googleMap.setCenter({ lat: selected.lat, lng: selected.lng });
  }
  updateMapScaleReadout();
}

function renderMap(ranked, selected) {
  if (state.mapProvider === "google") {
    renderGoogleMap(ranked, selected);
    return;
  }

  setMapProviderVisibility();
  if (!initMap()) return;

  sourceLayerGroup.clearLayers();
  assetLayerGroup.clearLayers();
  renderRoutes(ranked);

  assets.forEach((asset) => {
    const marker = L.marker([asset.lat, asset.lng], {
      icon: createAssetIcon(asset),
      title: `${asset.type} ${asset.id}`,
      draggable: asset.id !== "IC",
    })
      .bindTooltip(`${asset.type} ${asset.id}`)
      .addTo(assetLayerGroup);

    if (asset.id !== "IC") {
      marker.on("dragend", (event) => {
        const position = event.target.getLatLng();
        asset.lat = position.lat;
        asset.lng = position.lng;
        addFeed("Unit moved", `${asset.type} ${asset.id} moved to ${position.lat.toFixed(4)}, ${position.lng.toFixed(4)}.`);
        render();
      });
    }
  });

  ranked.forEach((source) => {
    const marker = L.marker([source.lat, source.lng], {
      icon: createSourceIcon(source),
      title: `${source.name}: ${labelFor(source.status)}, score ${source.score}`,
      zIndexOffset: source.id === state.selectedId ? 1000 : 0,
    })
      .bindPopup(
        `<strong>${source.name}</strong><br>${labelFor(source.status)} for ${
          responseModes[state.mode]
        }<br>Score ${source.score}/100<br>${source.confidence}% confidence`,
        { autoPan: false }
      )
      .on("click", () => selectSource(source.id))
      .addTo(sourceLayerGroup);

    if (source.id === state.selectedId) {
      marker.openPopup();
    }
  });

  if (state.mapFocusRequested && selected) {
    const targetZoom = Math.max(liveMap.getZoom(), 14);
    liveMap.flyTo([selected.lat, selected.lng], targetZoom, { animate: true, duration: 0.55 });
    state.mapFocusRequested = false;
  }
  updateMapScaleReadout();
}

function renderRankedList(ranked) {
  const list = document.getElementById("rankedList");
  if (!ranked.length) {
    list.innerHTML = `
      <div class="empty-state">
        <strong>No sources in radius</strong>
        <span>Increase source radius or move the fire point closer to official water-source records.</span>
      </div>
    `;
    return;
  }

  list.innerHTML = ranked
    .map(
      (source) => `
        <button class="source-card ${source.status} ${source.id === state.selectedId ? "selected" : ""}"
          type="button"
          data-source-card="${source.id}">
          <div class="source-card-top">
            <div>
              <h3>${source.name}</h3>
              <div class="source-meta">
                <span>${source.type}</span>
                <span>${source.travel} min</span>
                <span>${source.confidence}% confidence</span>
                <span>${source.freshness}</span>
              </div>
            </div>
            <span class="status-pill ${source.status}">${labelFor(source.status)}</span>
          </div>
          <div class="score-bar" aria-hidden="true">
            <div class="score-fill" style="width:${source.score}%;"></div>
          </div>
        </button>
      `
    )
    .join("");

  list.querySelectorAll("[data-source-card]").forEach((card) => {
    card.addEventListener("click", () => selectSource(card.dataset.sourceCard));
  });
}

function renderDetail(source) {
  const detail = document.getElementById("sourceDetail");
  if (!source) {
    detail.innerHTML = `
      <div class="empty-state">
        <strong>No selected source</strong>
        <span>Increase source radius or set a different fire point.</span>
      </div>
    `;
    return;
  }

  detail.innerHTML = `
    <div class="detail-heading">
      <div>
        <span class="eyebrow">Selected source</span>
        <h2>${source.name}</h2>
      </div>
      <span class="status-pill ${source.status}">${labelFor(source.status)}</span>
    </div>
    <div class="detail-grid">
      <div class="metric"><span>Score</span><strong>${source.score}/100</strong></div>
      <div class="metric"><span>Travel</span><strong>${source.travel} min</strong></div>
      <div class="metric"><span>Water</span><strong>${source.volume}%</strong></div>
      <div class="metric"><span>Access</span><strong>${source.access}%</strong></div>
      <div class="metric"><span>Suitability</span><strong>${source.suitability[state.mode]}%</strong></div>
      <div class="metric"><span>Confidence</span><strong>${source.confidence}%</strong></div>
      <div class="metric"><span>Freshness</span><strong>${source.freshness}</strong></div>
      <div class="metric"><span>Updated</span><strong>${source.lastUpdated}</strong></div>
    </div>
    <ul class="reason-list">
      ${source.reasons.map((reason) => `<li>${reason}</li>`).join("")}
      <li>Route: ${source.route}</li>
      ${(source.incidentNotes || []).map((note) => `<li>${note}</li>`).join("")}
      <li>Data: ${source.dataSource}</li>
      <li>Latest note: ${source.reportLog[source.reportLog.length - 1]}</li>
    </ul>
    <div class="report-actions" aria-label="Field report actions">
      <button type="button" data-report="confirmed">Confirm Usable</button>
      <button type="button" data-report="low-water">Low Water</button>
      <button type="button" data-report="gate-locked">Gate Locked</button>
      <button type="button" data-report="unsafe">Unsafe</button>
      <a class="map-link-button" href="${source.googleMapsUrl || makeGoogleDirectionsUrl(source)}" target="_blank" rel="noopener">Google Maps</a>
    </div>
  `;

  detail.querySelectorAll("[data-report]").forEach((button) => {
    button.addEventListener("click", () => submitReport(source.id, button.dataset.report));
  });
}

function renderFieldInstruction(ranked) {
  const top = ranked.find((source) => source.status === "use-first") || ranked[0];
  const el = document.getElementById("fieldInstruction");
  if (!top) {
    el.innerHTML = `
      <strong>No source in radius</strong>
      <p>Increase source radius or move the fire point. Official hydrants show around the current fire area.</p>
    `;
    return;
  }
  const backup = ranked.find((source) => source.id !== top.id && source.status !== "avoid");

  el.innerHTML = `
    <strong>${top.name}</strong>
    <p>${labelFor(top.status)} for ${responseModes[state.mode].toLowerCase()}. Travel ${
    top.travel
  } min via ${top.route.toLowerCase()}. Backup: ${backup ? backup.name : "none available"}.</p>
  `;
}

function renderFeed() {
  const feed = document.getElementById("changeFeed");
  feed.innerHTML = state.feed
    .slice(0, 8)
    .map(
      (item) => `
        <div class="feed-item">
          <strong>${item.title}</strong>
          <span>${item.time} - ${item.body}</span>
        </div>
      `
    )
    .join("");
}

function updateStatusText() {
  document.body.classList.toggle("offline", !state.online);
  document.getElementById("networkStatus").textContent = state.online ? "Online" : "Offline";
  document.getElementById("queueStatus").textContent = String(state.queuedReports);
  document.getElementById("toggleOnlineBtn").textContent = state.online ? "Go Offline" : "Go Online";
  document.getElementById("dataFreshness").textContent = state.online ? "Live sync" : "Cached view";
  document.getElementById("windReadout").textContent = `${state.wind.direction} ${state.wind.speed} km/h`;
  document.getElementById("rankTitle").textContent = responseModes[state.mode];
  document.getElementById("fireModelStatus").textContent = state.fireModelStatus;
  document.getElementById("visibleSourceStatus").textContent = `${state.displayedSourceCount}/${state.visibleSourceCount} @ ${state.sourceRadiusKm} km`;
  document.getElementById("fireSizeReadout").textContent = `${state.fireRadiusKm.toFixed(1)} km`;
  document.getElementById("sourceRadiusReadout").textContent = `${state.sourceRadiusKm} km`;
  document.getElementById("fireSizeRange").value = String(state.fireRadiusKm);
  document.getElementById("sourceRadiusRange").value = String(state.sourceRadiusKm);
  document.getElementById("setFireBtn").classList.toggle("active", state.fireSetMode);
}

function render() {
  const ranked = getRankedSources();
  if (ranked.length && !ranked.some((source) => source.id === state.selectedId)) {
    state.selectedId = ranked[0].id;
  }
  const selected = getSelected();
  updateProviderButtons();
  renderMap(ranked, selected);
  renderRankedList(ranked);
  renderDetail(selected);
  renderFieldInstruction(ranked);
  renderFeed();
  updateStatusText();
}

function addFeed(title, body) {
  state.feed.unshift({ title, body, time: "now" });
}

function sourceById(id) {
  return sources.find((source) => source.id === id);
}

async function loadOfficialHydrants() {
  if (state.officialHydrantsLoaded) return;

  try {
    const [hydrantResponse, standpipeResponse] = await Promise.all([fetch(hydrantDataUrl), fetch(standpipeDataUrl)]);
    if (!hydrantResponse.ok) throw new Error(`Hydrant data request failed with ${hydrantResponse.status}`);
    if (!standpipeResponse.ok) throw new Error(`Standpipe data request failed with ${standpipeResponse.status}`);
    const [hydrantGeojson, standpipeGeojson] = await Promise.all([hydrantResponse.json(), standpipeResponse.json()]);
    officialHydrants = (hydrantGeojson.features || []).map(hydrantFeatureToPoint).filter(Boolean);
    officialStandpipes = (standpipeGeojson.features || []).map(standpipeFeatureToPoint).filter(Boolean);

    removeKnownPlaceholderSources();
    const officialPool = hydrateOfficialSourcePool();
    state.officialHydrantsLoaded = true;
    refreshOperationalLayers();
    addFeed(
      "Official water points loaded",
      `${officialHydrants.length} hydrants and ${officialStandpipes.length} standpipes loaded; ${officialPool.hydrantCount + officialPool.standpipeCount} official source candidates filtered by radius.`
    );
    render();
  } catch (error) {
    removeKnownPlaceholderSources();
    addFeed("Water point data unavailable", "Water Corporation hydrant/standpipe packages could not be loaded. Verified demo sources remain available.");
    render();
    renderFeed();
  }
}

function switchMapProvider(provider) {
  if (provider === state.mapProvider) return;

  if (provider === "google" && !hasGoogleMapsKey()) {
    const input = document.getElementById("googleApiKeyInput");
    addFeed(
      "Google Maps needs a key",
      "Embedded provider mode needs a restricted Maps JavaScript API key. The Open Google Maps button works without one."
    );
    updateGoogleKeyStatus();
    renderFeed();
    input?.focus();
    return;
  }

  state.mapProvider = provider;
  setMapProviderVisibility();
  updateProviderButtons();

  if (provider === "google") {
    loadGoogleMapsApi()
      .then(() => render())
      .catch(() => {
        googleMapsReady = null;
        state.mapProvider = "leaflet";
        setMapProviderVisibility();
        updateProviderButtons();
        addFeed("Google Maps unavailable", "Google Maps could not load. Leaflet map remains active.");
        render();
      });
  } else {
    setTimeout(() => {
      if (liveMap) liveMap.invalidateSize();
    }, 0);
    render();
  }
}

function getQueuedReports() {
  try {
    return JSON.parse(localStorage.getItem(queuedReportsKey)) || [];
  } catch (error) {
    return [];
  }
}

function setQueuedReports(reports) {
  localStorage.setItem(queuedReportsKey, JSON.stringify(reports));
  state.queuedReports = reports.length;
}

function loadQueuedReports() {
  state.queuedReports = getQueuedReports().length;
}

function queueOfflineReport(source, type) {
  const reports = getQueuedReports();
  reports.push({
    sourceId: source.id,
    sourceName: source.name,
    type,
    mode: state.mode,
    capturedAt: new Date().toISOString(),
  });
  setQueuedReports(reports);
}

function submitReport(id, type) {
  const source = sourceById(id);
  if (!source) return;

  const updates = {
    confirmed: () => {
      source.confidence = clamp(source.confidence + 8);
      source.access = clamp(source.access + 4);
      source.safety = clamp(source.safety + 3);
      source.freshness = "Live";
      source.lastUpdated = "now";
      source.reportLog.push("Confirmed usable by field crew");
      addFeed("Source confirmed", `${source.name} marked usable by field crew.`);
    },
    "low-water": () => {
      source.volume = clamp(source.volume - 24);
      source.depletionRisk = clamp(source.depletionRisk + 18);
      source.freshness = "Live";
      source.lastUpdated = "now";
      source.reportLog.push("Low water reported by field crew");
      addFeed("Low water report", `${source.name} downgraded due to low water.`);
    },
    "gate-locked": () => {
      source.access = clamp(source.access - 28);
      source.confidence = clamp(source.confidence + 6);
      source.route = "Gate access issue";
      source.freshness = "Live";
      source.lastUpdated = "now";
      source.reportLog.push("Gate locked on approach");
      addFeed("Access issue", `${source.name} has a gate access warning.`);
    },
    unsafe: () => {
      source.safety = clamp(source.safety - 34);
      source.access = clamp(source.access - 12);
      source.freshness = "Live";
      source.lastUpdated = "now";
      source.reportLog.push("Unsafe conditions reported");
      addFeed("Safety warning", `${source.name} marked unsafe by field crew.`);
    },
  };

  updates[type]();
  if (!state.online) {
    queueOfflineReport(source, type);
    addFeed("Queued offline", "Report stored locally until connectivity returns.");
  }
  render();
}

function simulateWindShift() {
  state.wind = { direction: "E", speed: 46 };
  state.windDegrees = 90;
  state.fireModelStatus = "Simulated wind";
  sourceById("farm-dam-41").safety = clamp(sourceById("farm-dam-41").safety - 14);
  if (sourceById("creek-crossing")) sourceById("creek-crossing").safety = clamp(sourceById("creek-crossing").safety - 10);
  sourceById("lake-leschenaultia").confidence = clamp(sourceById("lake-leschenaultia").confidence - 6);
  rebuildFireGeometry();
  refreshOperationalLayers();
  addFeed("Wind shift", "Eastern wind shift increased exposure risk on two access routes.");
  render();
}

function simulateRoadClosure() {
  const target = getRankedSources().slice().reverse().find((source) => source.access > 35) || getRankedSources().at(-1);
  if (!target) return;
  const source = sourceById(target.id);
  source.access = clamp(source.access - 24);
  source.travel += 8;
  source.route = "Track closure";
  source.reportLog.push("Track closure entered by command");
  addFeed("Road closure", `${source.name} route downgraded after track closure.`);
  render();
}

function toggleOnline() {
  state.online = !state.online;
  addFeed(
    state.online ? "Connectivity restored" : "Offline mode active",
    state.online
      ? "Command post connection restored. Queued reports can sync."
      : "Dashboard using cached incident package and queued field updates."
  );
  render();
}

function syncQueue() {
  if (!state.online) {
    addFeed("Sync unavailable", "Reports remain queued until network access returns.");
  } else if (state.queuedReports === 0) {
    addFeed("No queued reports", "All field reports are already synced.");
  } else {
    addFeed("Reports synced", `${state.queuedReports} queued field report(s) synced to command.`);
    setQueuedReports([]);
  }
  render();
}

function exportPackage() {
  const payload = {
    app: "EFRAM",
    fullName: "Emergency Fire Response and Action Management",
    scenario: "Perth Hills sector 4",
    mode: state.mode,
    online: state.online,
    wind: state.wind,
    generatedAt: new Date().toISOString(),
    operationalPosition:
      "Decision-support prototype only. Validate with command intelligence, field reports, and agency procedures.",
    queuedReports: getQueuedReports(),
    layers: {
      activeMapProvider: state.mapProvider === "google" ? "Google Maps JavaScript API" : "Leaflet",
      basemap: state.mapProvider === "google" ? "Google Maps" : "OpenStreetMap",
      satellite: "Esri World Imagery",
      waterObservations: "DEA ga_s2_wo_provisional_3 WMS, observations style",
      officialHydrants: `${officialHydrants.length} Water Corporation Water Hydrant (WCORP-070) records loaded from WA SLIP`,
      officialStandpipes: `${officialStandpipes.length} Water Corporation Water Standpipe (WCORP-071) records loaded from WA SLIP`,
      fireIntelligence: "Manual demo perimeter and fire-front overlay",
    },
    sources: getRankedSources().map((source) => ({
      id: source.id,
      name: source.name,
      type: source.type,
      lat: source.lat,
      lng: source.lng,
      score: source.score,
      status: labelFor(source.status),
      confidence: source.confidence,
      freshness: source.freshness,
      lastUpdated: source.lastUpdated,
      route: source.route,
      dataSource: source.dataSource,
      googleMapsUrl: source.googleMapsUrl || makeGoogleDirectionsUrl(source),
      reasons: source.reasons,
    })),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "efram-incident-package.json";
  link.click();
  URL.revokeObjectURL(url);
  addFeed("Package exported", "Incident package JSON created for handoff or demo use.");
  render();
}

function bindControls() {
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      state.selectedId = getRankedSources()[0].id;
      state.mapFocusRequested = true;
      document.querySelectorAll(".mode-btn").forEach((btn) => btn.classList.toggle("active", btn === button));
      addFeed("Response mode changed", `Rankings recalculated for ${responseModes[state.mode].toLowerCase()}.`);
      render();
    });
  });

  document.querySelectorAll("[data-map-provider]").forEach((button) => {
    button.addEventListener("click", () => switchMapProvider(button.dataset.mapProvider));
  });

  document.getElementById("saveGoogleKeyBtn").addEventListener("click", saveGoogleApiKey);
  document.getElementById("clearGoogleKeyBtn").addEventListener("click", clearGoogleApiKey);
  document.getElementById("googleApiKeyInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") saveGoogleApiKey();
  });
  document.getElementById("openGoogleViewBtn").addEventListener("click", openGoogleMapsView);

  document.getElementById("fireSizeRange").addEventListener("input", (event) => {
    state.fireRadiusKm = Number(event.target.value);
    state.fireModelStatus = "Manual";
    rebuildFireGeometry();
    refreshOperationalLayers();
    addFeed("Fire size changed", `Fire size set to ${state.fireRadiusKm.toFixed(1)} km.`);
    render();
  });

  document.getElementById("sourceRadiusRange").addEventListener("input", (event) => {
    state.sourceRadiusKm = Number(event.target.value);
    refreshOperationalLayers();
    addFeed("Source radius changed", `Showing water sources within ${state.sourceRadiusKm} km of fire or large sources near units.`);
    render();
  });

  document.getElementById("windShiftBtn").addEventListener("click", simulateWindShift);
  document.getElementById("roadClosureBtn").addEventListener("click", simulateRoadClosure);
  document.getElementById("setFireBtn").addEventListener("click", () => {
    state.fireSetMode = !state.fireSetMode;
    state.fireModelStatus = state.fireSetMode ? "Click map" : "Manual";
    addFeed(
      state.fireSetMode ? "Set fire point" : "Set fire cancelled",
      state.fireSetMode ? "Click the map to place the current fire point." : "Manual fire point placement cancelled."
    );
    render();
  });
  document.getElementById("syncWeatherBtn").addEventListener("click", syncWeather);
  document.getElementById("toggleOnlineBtn").addEventListener("click", toggleOnline);
  document.getElementById("syncBtn").addEventListener("click", syncQueue);
  document.getElementById("exportBtn").addEventListener("click", exportPackage);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || window.location.protocol === "file:") return;

  navigator.serviceWorker
    .register("./service-worker.js")
    .then(() => {
      addFeed("App shell cached", "Core dashboard files cached for the local incident package.");
      renderFeed();
    })
    .catch(() => {
      addFeed("Cache unavailable", "App shell cache could not be registered in this browser.");
      renderFeed();
    });
}

removeKnownPlaceholderSources();
rebuildFireGeometry();
loadQueuedReports();
bindControls();
render();
loadOfficialHydrants();
registerServiceWorker();
