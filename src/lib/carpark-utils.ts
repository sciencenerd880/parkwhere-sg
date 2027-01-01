import type { AvailabilityStatus, CarparkWithDistance, LtaCarpark } from "@/types"
import { haversineDistance } from "./haversine"
import { calculateParkingFee, getAllMalls, matchMall } from "./rate-engine"

export const SEARCH_RADIUS_KM = 1
export const MAX_RESULTS = 10

export function filterCarparks(
  carparks: CarparkWithDistance[],
): CarparkWithDistance[] {
  return carparks
}

export function getAvailabilityStatus(lotsAvailable: number | null): AvailabilityStatus {
  if (lotsAvailable === null) return "unknown"
  if (lotsAvailable === 0) return "full"
  if (lotsAvailable <= 4) return "very_limited"
  if (lotsAvailable <= 20) return "limited"
  return "healthy"
}

export function enrichCarparksWithRates(
  carparks: CarparkWithDistance[],
  arrivalDate: Date = new Date(),
  durationMinutes: number = 120,
): CarparkWithDistance[] {
  // First pass: calculate individual rates
  const enriched = carparks.map((cp) => {
    const feeResult = calculateParkingFee(
      cp.address,
      cp.carparkNo,
      cp.agency,
      arrivalDate,
      durationMinutes,
    )

    return {
      ...cp,
      estimatedCost: feeResult.estimatedCost,
      rateSummary: feeResult.rateSummary,
      rateBreakdown: feeResult.breakdown,
      isMall: feeResult.isMall,
      mallName: feeResult.mallName ?? cp.mallName,
      mallId: feeResult.mallId ?? cp.mallId,
      entranceLabel: cp.entranceLabel ?? feeResult.entranceLabel,
      remarks: feeResult.remarks,
    }
  })

  // Second pass: find nearby mall benchmark to calculate savings for public HDB/URA lots
  const primaryMall = enriched.find((cp) => cp.isMall && cp.distance <= 0.5)
  const mallCost = primaryMall?.estimatedCost

  if (mallCost && mallCost > 0) {
    return enriched.map((cp) => {
      if (!cp.isMall && cp.estimatedCost !== null && cp.estimatedCost !== undefined) {
        const savings = Number((mallCost - cp.estimatedCost).toFixed(2))
        return {
          ...cp,
          savingsVsNearbyMall: savings >= 1.0 ? savings : null,
        }
      }
      return cp
    })
  }

  return enriched
}

export function mapToCarparkWithDistance(
  ltaCarparks: LtaCarpark[],
  destLat: number,
  destLng: number,
  arrivalDate: Date = new Date(),
  durationMinutes: number = 120,
): CarparkWithDistance[] {
  const matchedMallIds = new Set<string>()
  const combined: CarparkWithDistance[] = []

  // 1. Map LTA carparks within radius, upgrading matched malls to verified carpark entrance pins
  for (const cp of ltaCarparks) {
    const mall = matchMall(cp.development, cp.carParkId)
    const hasEntranceOverride =
      mall?.entranceLat !== undefined && mall?.entranceLng !== undefined

    const lat = hasEntranceOverride ? mall.entranceLat! : cp.lat
    const lng = hasEntranceOverride ? mall.entranceLng! : cp.lng
    const dist = haversineDistance(destLat, destLng, lat, lng)

    if (dist > SEARCH_RADIUS_KM) continue

    if (mall) {
      matchedMallIds.add(mall.id)
    }

    combined.push({
      carparkNo: cp.carParkId,
      address: cp.development,
      lat,
      lng,
      agency: cp.agency,
      distance: dist,
      lotsAvailable: cp.availableLots,
      totalLots: null,
      lastUpdated: null,
      availabilityStatus: getAvailabilityStatus(cp.availableLots),
      isMall: Boolean(mall),
      mallName: mall?.name,
      mallId: mall?.id,
      entranceLabel: mall?.entranceLabel,
      hasEntrancePin: hasEntranceOverride,
    })
  }

  // 2. Synthesize curated malls within radius that are not published in LTA's live feed
  //    (e.g., i12 Katong, Jewel Changi Airport, Parkway Parade, Pasir Ris Mall, etc.)
  for (const mall of getAllMalls()) {
    if (matchedMallIds.has(mall.id)) continue
    if (mall.entranceLat === undefined || mall.entranceLng === undefined) continue

    const dist = haversineDistance(
      destLat,
      destLng,
      mall.entranceLat,
      mall.entranceLng,
    )
    if (dist > SEARCH_RADIUS_KM) continue

    combined.push({
      carparkNo: `MALL_${mall.id}`,
      address: `${mall.name} Car Park`,
      lat: mall.entranceLat,
      lng: mall.entranceLng,
      agency: "Mall",
      distance: dist,
      lotsAvailable: null,
      totalLots: null,
      lastUpdated: null,
      availabilityStatus: "unknown",
      isMall: true,
      mallName: mall.name,
      mallId: mall.id,
      entranceLabel: mall.entranceLabel,
      hasEntrancePin: true,
    })
  }

  const nearest = combined
    .sort((a, b) => a.distance - b.distance)
    .slice(0, MAX_RESULTS)

  return enrichCarparksWithRates(nearest, arrivalDate, durationMinutes)
}
