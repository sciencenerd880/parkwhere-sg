import type {
  AvailabilityStatus,
  CarparkSortBy,
  CarparkWithDistance,
  DayTypeOverride,
  LtaCarpark,
} from "@/types"
import { haversineDistance } from "./haversine"
import { calculateParkingFee, getAllMalls, matchMall } from "./rate-engine"

export const SEARCH_RADIUS_KM = 1
export const MAX_RESULTS = 10

export interface FilterCarparksOptions {
  sortBy?: CarparkSortBy
  hideFull?: boolean
  evOnly?: boolean
}

function smartScore(cp: CarparkWithDistance): number {
  // Lower score = better recommendation for SG drivers
  let score = cp.distance * 10 // 0.1 km = +1.0

  // Strongly penalize full (0 lots) carparks so they sink to the bottom
  if (cp.lotsAvailable === 0) {
    score += 100
  } else if (cp.lotsAvailable !== null && cp.lotsAvailable <= 4) {
    score += 4.5 // very limited / filling fast
  } else if (cp.lotsAvailable !== null && cp.lotsAvailable <= 15) {
    score += 1.5
  } else if (cp.lotsAvailable === null) {
    score += 1.0 // slight preference for live-confirmed open lots over unknown
  }

  // Factor in verified parking cost (every $2 ≈ +1.0)
  if (!cp.rateUnverified && cp.estimatedCost !== null && cp.estimatedCost !== undefined) {
    score += cp.estimatedCost * 0.5
  } else {
    score += 2.5
  }

  return score
}

export function filterCarparks(
  carparks: CarparkWithDistance[],
  options: FilterCarparksOptions = {},
): CarparkWithDistance[] {
  const { sortBy = "nearest", hideFull = false, evOnly = false } = options

  let list = carparks.filter((cp) => {
    if (hideFull && cp.lotsAvailable === 0) return false
    if (evOnly && (!cp.evCharging || cp.evCharging.totalLots === 0)) return false
    return true
  })

  if (sortBy === "smart") {
    list = list.sort((a, b) => smartScore(a) - smartScore(b))
  } else if (sortBy === "cheapest") {
    list = list.sort((a, b) => {
      const aFull = a.lotsAvailable === 0 ? 1 : 0
      const bFull = b.lotsAvailable === 0 ? 1 : 0
      if (aFull !== bFull) return aFull - bFull

      const aCost =
        !a.rateUnverified && a.estimatedCost !== null && a.estimatedCost !== undefined
          ? a.estimatedCost
          : Number.POSITIVE_INFINITY
      const bCost =
        !b.rateUnverified && b.estimatedCost !== null && b.estimatedCost !== undefined
          ? b.estimatedCost
          : Number.POSITIVE_INFINITY
      if (aCost !== bCost) return aCost - bCost

      return a.distance - b.distance
    })
  } else if (sortBy === "most_lots") {
    list = list.sort((a, b) => {
      const aLots = a.lotsAvailable ?? -1
      const bLots = b.lotsAvailable ?? -1
      if (aLots !== bLots) return bLots - aLots
      return a.distance - b.distance
    })
  }

  return list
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
  dayTypeOverride: DayTypeOverride = "auto",
): CarparkWithDistance[] {
  // First pass: calculate individual rates
  const enriched = carparks.map((cp) => {
    const feeResult = calculateParkingFee(
      cp.address,
      cp.carparkNo,
      cp.agency,
      arrivalDate,
      durationMinutes,
      dayTypeOverride,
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
      gracePeriodMins: feeResult.gracePeriodMins,
      perEntryNudge: feeResult.perEntryNudge ?? null,
      rateUnverified: feeResult.rateUnverified ?? false,
      savingsVsNearbyMall: null as number | null,
    }
  })

  // Second pass: find primary nearby mall benchmark to calculate savings for
  // any open (non-full) carpark with verified pricing (HDB, URA, or cheaper flat-rate mall)
  const primaryMall = enriched.find(
    (cp) =>
      cp.isMall &&
      cp.distance <= 0.5 &&
      !cp.rateUnverified &&
      cp.estimatedCost !== null &&
      cp.estimatedCost !== undefined &&
      cp.estimatedCost > 0,
  )
  const mallCost = primaryMall?.estimatedCost

  if (primaryMall && mallCost && mallCost > 0) {
    return enriched.map((cp) => {
      const isSelf = cp.carparkNo === primaryMall.carparkNo
      const isFull = cp.lotsAvailable === 0
      const hasVerifiedCost =
        !cp.rateUnverified &&
        cp.estimatedCost !== null &&
        cp.estimatedCost !== undefined

      if (!isSelf && !isFull && hasVerifiedCost) {
        const savings = Number((mallCost - cp.estimatedCost!).toFixed(2))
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
  dayTypeOverride: DayTypeOverride = "auto",
): CarparkWithDistance[] {
  const matchedMallIds = new Set<string>()
  const combined: CarparkWithDistance[] = []
  const fetchedAt = new Date().toISOString()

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
      lastUpdated: fetchedAt,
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

    const venueAgency =
      mall.category === "hospital"
        ? "Hospital"
        : mall.category === "polyclinic"
          ? "Polyclinic"
          : mall.category === "medical"
            ? "Medical"
            : "Mall"

    combined.push({
      carparkNo: `MALL_${mall.id}`,
      address: `${mall.name} Car Park`,
      lat: mall.entranceLat,
      lng: mall.entranceLng,
      agency: venueAgency,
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

  return enrichCarparksWithRates(
    nearest,
    arrivalDate,
    durationMinutes,
    dayTypeOverride,
  )
}
