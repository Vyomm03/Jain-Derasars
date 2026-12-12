import { CONFIG } from "../data/config.js";

/**
 * Builds a single Google Maps Directions URL for a list of temples.
 * Omits `origin` so Google Maps starts from the user's live GPS location.
 */
export function buildMapsUrl(temples, travelMode = CONFIG.TRAVEL_MODE) {
  const points = temples.map(t => `${t.lat},${t.lng}`);
  const destination = points.pop();
  let url =
    "https://www.google.com/maps/dir/?api=1" +
    "&destination=" +
    encodeURIComponent(destination);
  if (points.length) {
    url += "&waypoints=" + encodeURIComponent(points.join("|"));
  }
  return url + "&travelmode=" + encodeURIComponent(travelMode);
}

/**
 * Splits routes exceeding Google Maps mobile waypoint limits into sequential legs.
 */
export function buildMapsLegs(
  temples,
  travelMode = CONFIG.TRAVEL_MODE,
  maxStops = CONFIG.MAX_MAPS_STOPS
) {
  if (!temples || temples.length === 0) return [];
  if (temples.length <= maxStops) {
    return [{ part: null, url: buildMapsUrl(temples, travelMode) }];
  }

  const legs = [];
  for (let i = 0; i < temples.length; i += maxStops) {
    const slice = temples.slice(i, i + maxStops);
    legs.push({
      part: legs.length + 1,
      url: buildMapsUrl(slice, travelMode)
    });
  }
  return legs;
}
