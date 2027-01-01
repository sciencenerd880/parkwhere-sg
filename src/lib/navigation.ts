import type { CarparkWithDistance } from "@/types"

export type NavigationApp = "google" | "apple" | "waze"

/**
 * Builds a turn-by-turn navigation deep link for Google Maps, Apple Maps, or Waze.
 *
 * For mall carparks:
 * - Google Maps uses a named `"<Mall> Car Park, Singapore"` query when available so
 *   Google Maps snaps directly to its native "P" (Car Park) entrance POI, falling back
 *   to verified entrance coordinates if no mall name is set.
 * - Waze receives BOTH the verified carpark entrance `ll` coordinates and a `q` label
 *   so Waze navigates straight to the gantry/ramp while showing the carpark name.
 * - Apple Maps receives the verified entrance `daddr` coordinates with driving mode
 *   (`dirflg=d`) and a `q` label.
 *
 * For public HDB/URA carparks, exact `lat,lng` coordinates are passed directly.
 */
export function buildNavigationUrl(
  carpark: Pick<
    CarparkWithDistance,
    "lat" | "lng" | "isMall" | "mallName" | "address"
  >,
  app: NavigationApp,
): string {
  const { lat, lng, isMall, mallName } = carpark
  const carparkLabel = isMall && mallName ? `${mallName} Car Park` : null

  if (app === "google") {
    if (carparkLabel) {
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${carparkLabel}, Singapore`,
      )}&travelmode=driving`
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`
  }

  if (app === "apple") {
    if (carparkLabel) {
      return `https://maps.apple.com/?daddr=${lat},${lng}&q=${encodeURIComponent(
        carparkLabel,
      )}&dirflg=d`
    }
    return `https://maps.apple.com/?daddr=${lat},${lng}&dirflg=d`
  }

  // Waze
  if (carparkLabel) {
    return `https://waze.com/ul?ll=${lat},${lng}&q=${encodeURIComponent(
      carparkLabel,
    )}&navigate=yes`
  }
  return `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`
}
