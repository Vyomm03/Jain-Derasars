/**
 * Global application configuration.
 * Update LAST_VERIFIED and CORRECTION_EMAILS before publishing.
 */
export const CONFIG = {
  TRAVEL_MODE: "walking", // Default: "walking" or "driving"
  NEAREST_COUNT: 5,
  MAX_MAPS_STOPS: 10, // Safe mobile Google Maps URL limit (9 waypoints + 1 destination)
  LAST_VERIFIED: "December 2026",
  CORRECTION_EMAILS: [
    "placeholder1@example.com",
    "placeholder2@example.com"
  ]
};
