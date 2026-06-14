# Water Source Ranking Model

## Purpose

EFRAM ranks water sources so responders can quickly compare options. The ranking should be transparent and explainable. A responder should always be able to see why one source is preferred over another.

The model should not make final life-safety decisions on its own. It should support incident command and field crews with a clear, evidence-based recommendation.

## Response Modes

Each mode changes what "best" means.

- Truck refill: prioritizes road access, refill rate, turning space, travel time, and safety.
- Aircraft pickup: prioritizes open water area, approach clearance, volume, smoke exposure, and aircraft suitability.
- Portable pump: prioritizes pump setup, depth, bank access, hose distance, and crew safety.
- Staging support: prioritizes volume, reliability, space, road access, and ability to support multiple crews.

## Recommended Ranking Inputs

Core operational factors:

- Distance from current sector.
- Estimated travel time.
- Fire exposure risk.
- Road/track access.
- Crew safety.
- Water volume.
- Refill rate.
- Source type.
- Response-mode suitability.
- Confidence in the data.
- Last update time.
- Depletion risk.
- Community importance or cost.
- Permission or access control.
- Terrain difficulty.
- Smoke visibility.
- Wind direction and forecast change.
- Proximity to active fire or approved thermal-detection layers.
- Route closure risk.
- Turning space for appliances.
- Aircraft pickup clearance.
- Pump setup feasibility.
- Communications coverage.
- Whether a field crew has verified the source.

## Example Weights For Prototype

These weights can be adjusted after testing with responders.

| Factor | Example Weight | Why It Matters |
| --- | ---: | --- |
| Safety | 17% | Do not send crews into unsafe areas. |
| Access | 16% | A good water source is useless if crews cannot reach it. |
| Water availability | 16% | Higher volume and refill rate make a source more useful. |
| Mode suitability | 15% | Truck, aircraft, pump, and staging needs differ. |
| Proximity | 15% | Closer sources can reduce turnaround time. |
| Data confidence | 13% | Unverified sources need caution. |
| Travel penalty | -8% | Long routes reduce operational value. |
| Community cost | -5% | Avoid unnecessary harm to important supply. |
| Depletion risk | -5% | Avoid sources likely to run out quickly. |

## Status Categories

Use these categories in the interface:

- Use First: strong score, acceptable safety, access, and confidence.
- Backup: usable but not the best option.
- Verify: potentially useful, but confidence, access, or data freshness is weak.
- Avoid: unsafe, inaccessible, too low confidence, or too poor for current mode.

## Suggested Threshold Logic

Example:

```js
if (source.safety < 38 || source.access < 35 || score < 36) return "avoid";
if (source.confidence < 58 || source.access < 55) return "verify";
if (score >= 72) return "use-first";
return "backup";
```

## Confidence Handling

Confidence should increase when:

- A recent field report confirms the source.
- Satellite water observation matches the known source.
- The source has an official authority record.
- The latest timestamp is recent.

Confidence should decrease when:

- The source is old or unverified.
- Smoke/cloud affects satellite observation.
- The source is on private land with unknown access.
- Reports conflict.
- A road closure or gate warning appears.

## Examples

Mundaring standpipe:

- Likely strong for truck refill.
- Poor for aircraft pickup.
- High confidence if water authority or crew verified.

Lake Leschenaultia:

- Stronger for aircraft pickup.
- May have public access and smoke/visibility concerns.
- Could be lower for truck refill if approach is narrow.

Farm dam:

- Potentially useful if close.
- Needs confidence warning because depth, access, ownership, and water level may be uncertain.

Reservoir:

- High volume.
- May have high community importance and controlled access.
- Needs liaison approval and cannot automatically be treated as first choice.

Creek crossing:

- May look useful on a map.
- Could be low volume, poor access, and exposed to the fire edge.
- Often a verify or avoid source unless field-confirmed.

## Important Design Rule

EFRAM should always show the reasons behind a ranking. Avoid a black-box score. A useful card should show:

- Score.
- Status.
- Travel time.
- Confidence.
- Main reasons.
- Latest update.
- Route/access warning.
- Recommended use mode.
