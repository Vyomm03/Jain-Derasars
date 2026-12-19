const EARTH_RADIUS_M = 6371000;

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * Computes great-circle distance in meters between two { lat, lng } coordinates.
 */
export function haversineMeters(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Formats meters into a concise human-readable distance string.
 */
export function formatDistance(meters) {
  if (!Number.isFinite(meters)) return "";
  if (meters < 1000) {
    const rounded = Math.max(10, Math.round(meters / 10) * 10);
    return `${rounded}\u00A0m`;
  }
  return `${(meters / 1000).toFixed(1)}\u00A0km`;
}

/**
 * Sums consecutive stop-to-stop Haversine distances along a route (meters).
 * Does not compute or invent walking times.
 */
export function estimateRouteDistanceMeters(temples) {
  if (!temples || temples.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < temples.length; i++) {
    total += haversineMeters(temples[i - 1], temples[i]);
  }
  return total;
}

/**
 * Wraps navigator.geolocation.getCurrentPosition in a Promise with typed error keys.
 * Never persists coordinates to storage.
 */
export function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (typeof window !== "undefined" && window.isSecureContext === false) {
      reject(new Error("geoInsecure"));
      return;
    }
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      reject(new Error("geoUnsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      err => {
        if (err && err.code === 1) reject(new Error("geoDenied"));
        else reject(new Error("geoUnavailable"));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

/**
 * Returns the shortest distance (in meters) from userPos to any temple in the list.
 */
export function computeRouteMinDistance(userPos, temples) {
  let min = Infinity;
  for (const t of temples) {
    const d = haversineMeters(userPos, t);
    if (d < min) min = d;
  }
  return min;
}

/**
 * Orients a curated route so the closer endpoint (first vs last stop) starts first.
 */
export function orientRouteForUser(userPos, temples) {
  if (!userPos || !temples || temples.length < 2) {
    return { temples: temples ? temples.slice() : [], reversed: false };
  }
  const distStart = haversineMeters(userPos, temples[0]);
  const distEnd = haversineMeters(userPos, temples[temples.length - 1]);
  if (distEnd < distStart) {
    return { temples: temples.slice().reverse(), reversed: true };
  }
  return { temples: temples.slice(), reversed: false };
}

/**
 * Orders temples into a sensible path starting from `startPos`
 * using Nearest-Neighbor followed by a 2-opt refinement pass.
 */
export function orderNearestPath(startPos, temples) {
  if (!temples || temples.length <= 1) return temples ? temples.slice() : [];

  const remaining = temples.slice();
  const ordered = [];
  let cursor = startPos;

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestDist = haversineMeters(cursor, remaining[0]);
    for (let i = 1; i < remaining.length; i++) {
      const d = haversineMeters(cursor, remaining[i]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    const [picked] = remaining.splice(bestIdx, 1);
    ordered.push(picked);
    cursor = picked;
  }

  // 2-opt local optimization keeping `startPos` anchored before index 0
  if (ordered.length >= 3) {
    let improved = true;
    while (improved) {
      improved = false;
      for (let i = 0; i < ordered.length - 1; i++) {
        const prevA = i === 0 ? startPos : ordered[i - 1];
        const a = ordered[i];
        for (let j = i + 1; j < ordered.length; j++) {
          const b = ordered[j];
          const nextB = j + 1 < ordered.length ? ordered[j + 1] : null;

          const currentCost =
            haversineMeters(prevA, a) + (nextB ? haversineMeters(b, nextB) : 0);
          const swappedCost =
            haversineMeters(prevA, b) + (nextB ? haversineMeters(a, nextB) : 0);

          if (swappedCost + 1 < currentCost) {
            const segment = ordered.slice(i, j + 1).reverse();
            ordered.splice(i, j - i + 1, ...segment);
            improved = true;
          }
        }
      }
    }
  }

  return ordered;
}

/**
 * Selects the `count` closest temples to `userPos` and orders them into a path.
 */
export function pickNearestTemples(userPos, allTemples, count) {
  const ranked = allTemples
    .map(t => ({ temple: t, dist: haversineMeters(userPos, t) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, count)
    .map(item => item.temple);

  return orderNearestPath(userPos, ranked);
}
