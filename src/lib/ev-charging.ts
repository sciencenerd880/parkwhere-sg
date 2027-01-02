import type {
  CarparkWithDistance,
  EvChargingInfo,
  EvConnectorGroup,
  EvStation,
} from "@/types"
import { haversineDistance } from "@/lib/haversine"

const LTA_BATCH_DOWNLOAD_HOSTS = new Set([
  "dmprod-datasets.s3.ap-southeast-1.amazonaws.com",
])

function toArray<T>(val: unknown): T[] {
  return Array.isArray(val) ? (val as T[]) : []
}

function cleanStr(val: unknown): string {
  if (typeof val === "number") return String(val)
  if (typeof val !== "string") return ""
  return val.trim().replace(/\s+/g, " ")
}

function toNum(val: unknown): number | null {
  if (typeof val === "number" && Number.isFinite(val)) return val
  if (typeof val === "string") {
    const cleaned = val.replace(/[^0-9.\-]/g, "")
    const parsed = Number.parseFloat(cleaned)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

function isAvailableStatus(raw: unknown): boolean {
  const s = cleanStr(raw).toLowerCase()
  return (
    s === "1" ||
    s === "available" ||
    s === "free" ||
    s === "vacant" ||
    s === "open"
  )
}

function inferPowerType(
  rawCurrent: string,
  plugType: string,
  powerKw: number | null,
): "AC" | "DC" | "Unknown" {
  const upper = `${rawCurrent} ${plugType}`.toUpperCase()
  if (upper.includes("DC") || upper.includes("CCS") || upper.includes("CHADEMO")) {
    return "DC"
  }
  if (upper.includes("AC") || upper.includes("TYPE 2") || upper.includes("TYPE2")) {
    return "AC"
  }
  if (powerKw !== null) {
    return powerKw >= 43 ? "DC" : "AC"
  }
  return "Unknown"
}

function normalizePlugLabel(raw: string, powerType: "AC" | "DC" | "Unknown"): string {
  const cleaned = cleanStr(raw)
  const upper = cleaned.toUpperCase()
  if (!cleaned) return powerType === "DC" ? "CCS2" : powerType === "AC" ? "Type 2" : "EV Plug"
  if (upper.includes("CCS")) return "CCS2"
  if (upper.includes("CHADEMO")) return "CHAdeMO"
  if (upper.includes("TYPE 2") || upper.includes("TYPE2") || upper.includes("MENNEKES")) {
    return "Type 2"
  }
  return cleaned
}

export function isAllowedLtaEvBatchUrl(value: unknown): value is string {
  if (typeof value !== "string") return false
  try {
    const url = new URL(value)
    return (
      url.protocol === "https:" &&
      LTA_BATCH_DOWNLOAD_HOSTS.has(url.hostname.toLowerCase()) &&
      /^\/ev-batch\/\d{4}-\d{2}-\d{2}\//i.test(url.pathname)
    )
  } catch {
    return false
  }
}

export function extractLtaEvBatchLink(payload: unknown): string {
  if (!payload || typeof payload !== "object") return ""
  const obj = payload as Record<string, unknown>

  for (const key of ["Link", "link", "DownloadLink", "downloadLink"]) {
    if (isAllowedLtaEvBatchUrl(obj[key])) return obj[key] as string
  }

  for (const val of Object.values(obj)) {
    if (val && typeof val === "object") {
      const nested = extractLtaEvBatchLink(val)
      if (nested) return nested
    }
  }
  return ""
}

function extractRawRecords(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) return payload as Record<string, unknown>[]
  if (!payload || typeof payload !== "object") return []
  const obj = payload as Record<string, unknown>

  for (const key of [
    "evLocationsData",
    "EvLocationsData",
    "value",
    "Value",
    "stations",
    "Stations",
    "data",
    "Data",
  ]) {
    if (Array.isArray(obj[key])) return obj[key] as Record<string, unknown>[]
  }

  return []
}

function getOperator(source: Record<string, unknown>): string {
  return (
    cleanStr(source.operatorName ?? source.OperatorName) ||
    cleanStr(source.operator ?? source.Operator) ||
    cleanStr(source.providerName ?? source.ProviderName) ||
    cleanStr(source.provider ?? source.Provider) ||
    ""
  )
}

export function normalizeEvBatchStations(payload: unknown): EvStation[] {
  const records = extractRawRecords(payload)
  const stations: EvStation[] = []

  for (let idx = 0; idx < records.length; idx++) {
    const rec = records[idx]
    if (!rec || typeof rec !== "object") continue

    const lat = toNum(rec.latitude ?? rec.Latitude ?? rec.lat ?? rec.Lat)
    // Note: LTA's EVCBatch JSON historically spells longitude as "longtitude"
    const lng = toNum(
      rec.longtitude ??
        rec.Longtitude ??
        rec.longitude ??
        rec.Longitude ??
        rec.lng ??
        rec.Lng,
    )
    if (lat === null || lng === null) continue
    if (lat < 1.15 || lat > 1.5 || lng < 103.55 || lng > 104.1) continue

    const name = cleanStr(rec.name ?? rec.Name ?? rec.address ?? rec.Address) || `EV Station ${idx + 1}`
    const address = cleanStr(rec.address ?? rec.Address) || name
    const postalMatch = address.match(/\b(\d{6})\b/)
    const postalCode = cleanStr(rec.postalCode ?? rec.PostalCode) || (postalMatch ? postalMatch[1] : "")

    const chargingPoints = toArray<Record<string, unknown>>(
      rec.chargingPoints ?? rec.ChargingPoints ?? rec.chargers,
    )

    const recOperator = getOperator(rec)
    const operatorsSet = new Set<string>()
    if (recOperator) operatorsSet.add(recOperator)

    const groupMap = new Map<string, EvConnectorGroup>()
    let position = cleanStr(rec.position ?? rec.Position)
    let operationHours = cleanStr(
      rec.operationHours ?? rec.OperationHours ?? rec.operatingHours ?? rec.OperatingHours,
    )

    const addPlugGroup = (
      plug: Record<string, unknown>,
      fallbackOperator: string,
      fallbackStatus: unknown,
    ) => {
      const op = getOperator(plug) || fallbackOperator || "EV Operator"
      if (op) operatorsSet.add(op)

      const rawPowerRating = cleanStr(plug.powerRating ?? plug.PowerRating)
      const rawCurrent = cleanStr(plug.current ?? plug.Current ?? plug.powerType ?? plug.PowerType)
      const powerKw = toNum(
        plug.chargingSpeed ??
          plug.ChargingSpeed ??
          plug.powerKw ??
          plug.PowerKw ??
          plug.powerKW ??
          plug.PowerKW ??
          rawPowerRating,
      )
      const rawPlugType = cleanStr(plug.plugType ?? plug.PlugType ?? plug.type ?? plug.Type)
      const powerType = inferPowerType(rawCurrent || rawPowerRating, rawPlugType, powerKw)
      const plugType = normalizePlugLabel(rawPlugType, powerType)

      const priceType = cleanStr(plug.priceType ?? plug.PriceType)
      const rawPrice = toNum(plug.price ?? plug.Price)
      const priceKwh =
        rawPrice !== null && (rawPrice === 0 || !priceType || /kwh/i.test(priceType))
          ? rawPrice
          : null

      const evIds = toArray<Record<string, unknown>>(
        plug.evIds ?? plug.EvIds ?? plug.evIDs ?? plug.EvIDs,
      )

      const total = evIds.length > 0 ? evIds.length : 1
      const available =
        evIds.length > 0
          ? evIds.filter((e) => isAvailableStatus(e.status ?? e.Status)).length
          : isAvailableStatus(plug.status ?? plug.Status ?? fallbackStatus)
            ? 1
            : 0

      const key = `${plugType}|${powerType}|${powerKw ?? ""}|${op}|${priceKwh ?? ""}`
      const existing = groupMap.get(key)
      if (existing) {
        existing.total += total
        existing.available += available
      } else {
        groupMap.set(key, {
          plugType,
          powerType,
          powerKw,
          available,
          total,
          priceKwh,
          operator: op,
        })
      }
    }

    if (chargingPoints.length > 0) {
      for (const cp of chargingPoints) {
        const cpOp = getOperator(cp) || recOperator
        if (cpOp) operatorsSet.add(cpOp)
        if (!position) position = cleanStr(cp.position ?? cp.Position)
        if (!operationHours) {
          operationHours = cleanStr(
            cp.operationHours ?? cp.OperationHours ?? cp.operatingHours ?? cp.OperatingHours,
          )
        }

        const plugs = toArray<Record<string, unknown>>(cp.plugTypes ?? cp.PlugTypes)
        if (plugs.length > 0) {
          for (const plug of plugs) {
            addPlugGroup(plug, cpOp, cp.status ?? cp.Status ?? rec.status ?? rec.Status)
          }
        } else {
          // Point without plugTypes array — inspect direct evIds
          const evIds = toArray<Record<string, unknown>>(
            cp.evIds ?? cp.EvIds ?? cp.evIDs ?? cp.EvIDs,
          )
          const total = evIds.length || 1
          const available =
            evIds.length > 0
              ? evIds.filter((e) => isAvailableStatus(e.status ?? e.Status)).length
              : isAvailableStatus(cp.status ?? cp.Status ?? rec.status ?? rec.Status)
                ? 1
                : 0
          const key = `Type 2|AC||${cpOp || "EV Operator"}|`
          const existing = groupMap.get(key)
          if (existing) {
            existing.total += total
            existing.available += available
          } else {
            groupMap.set(key, {
              plugType: "Type 2",
              powerType: "AC",
              powerKw: null,
              available,
              total,
              priceKwh: null,
              operator: cpOp || "EV Operator",
            })
          }
        }
      }
    } else {
      const topPlugs = toArray<Record<string, unknown>>(rec.plugTypes ?? rec.PlugTypes)
      for (const plug of topPlugs) {
        addPlugGroup(plug, recOperator, rec.status ?? rec.Status)
      }
    }

    const connectors = [...groupMap.values()].sort((a, b) => {
      if (a.powerType !== b.powerType) return a.powerType === "DC" ? -1 : 1
      return (b.powerKw ?? 0) - (a.powerKw ?? 0)
    })

    if (connectors.length === 0) continue

    const totalLots = connectors.reduce((sum, c) => sum + c.total, 0)
    const availableLots = connectors.reduce((sum, c) => sum + c.available, 0)
    const acTotal = connectors
      .filter((c) => c.powerType === "AC")
      .reduce((sum, c) => sum + c.total, 0)
    const dcTotal = connectors
      .filter((c) => c.powerType === "DC")
      .reduce((sum, c) => sum + c.total, 0)
    const maxPowerKw = connectors.reduce<number | null>(
      (max, c) => (c.powerKw !== null && (max === null || c.powerKw > max) ? c.powerKw : max),
      null,
    )
    const prices = connectors
      .map((c) => c.priceKwh)
      .filter((p): p is number => p !== null && p >= 0)
    const minPriceKwh = prices.length > 0 ? Math.min(...prices) : null
    const maxPriceKwh = prices.length > 0 ? Math.max(...prices) : null

    stations.push({
      id: cleanStr(rec.locationId ?? rec.LocationId ?? rec.id ?? rec.Id) || `ev-${idx}`,
      name,
      address,
      postalCode,
      lat,
      lng,
      availableLots,
      totalLots,
      hasFastDc: dcTotal > 0 || (maxPowerKw !== null && maxPowerKw >= 43),
      maxPowerKw,
      acTotal,
      dcTotal,
      operators: [...operatorsSet].filter(Boolean),
      minPriceKwh,
      maxPriceKwh,
      position,
      operationHours,
      connectors,
    })
  }

  return stations
}

function normalizeNameForMatch(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b(car\s*park|carpark|mscp|shopping\s*centre|shopping\s*center|mall)\b/g, "")
    .replace(/[^a-z0-9]/g, "")
}

/**
 * Matches nearby live LTA EV charging stations onto each carpark by proximity
 * (<= 140m) or matching mall/development name within 250m, aggregating multiple
 * operators/plug groups inside the same carpark.
 */
export function attachEvChargingToCarparks(
  carparks: CarparkWithDistance[],
  stations: EvStation[],
  lastUpdated: string | null = null,
): CarparkWithDistance[] {
  if (stations.length === 0) return carparks

  return carparks.map((cp) => {
    const cpNameKey = normalizeNameForMatch(cp.mallName || cp.address)

    const matched = stations.filter((st) => {
      const distKm = haversineDistance(cp.lat, cp.lng, st.lat, st.lng)
      if (distKm <= 0.14) return true
      if (distKm <= 0.25 && cpNameKey.length >= 4) {
        const stNameKey = normalizeNameForMatch(`${st.name} ${st.address}`)
        return stNameKey.includes(cpNameKey) || cpNameKey.includes(stNameKey.slice(0, 8))
      }
      return false
    })

    if (matched.length === 0) return cp

    const mergedGroups = new Map<string, EvConnectorGroup>()
    const operatorsSet = new Set<string>()
    let position = ""
    let operationHours = ""

    for (const st of matched) {
      for (const op of st.operators) operatorsSet.add(op)
      if (!position && st.position) position = st.position
      if (!operationHours && st.operationHours) operationHours = st.operationHours

      for (const conn of st.connectors) {
        const key = `${conn.plugType}|${conn.powerType}|${conn.powerKw ?? ""}|${conn.operator}|${conn.priceKwh ?? ""}`
        const existing = mergedGroups.get(key)
        if (existing) {
          existing.available += conn.available
          existing.total += conn.total
        } else {
          mergedGroups.set(key, { ...conn })
        }
      }
    }

    const connectors = [...mergedGroups.values()].sort((a, b) => {
      if (a.powerType !== b.powerType) return a.powerType === "DC" ? -1 : 1
      return (b.powerKw ?? 0) - (a.powerKw ?? 0)
    })

    const totalLots = connectors.reduce((sum, c) => sum + c.total, 0)
    const availableLots = connectors.reduce((sum, c) => sum + c.available, 0)
    const acTotal = connectors
      .filter((c) => c.powerType === "AC")
      .reduce((sum, c) => sum + c.total, 0)
    const dcTotal = connectors
      .filter((c) => c.powerType === "DC")
      .reduce((sum, c) => sum + c.total, 0)
    const maxPowerKw = connectors.reduce<number | null>(
      (max, c) => (c.powerKw !== null && (max === null || c.powerKw > max) ? c.powerKw : max),
      null,
    )
    const prices = connectors
      .map((c) => c.priceKwh)
      .filter((p): p is number => p !== null && p >= 0)

    const evCharging: EvChargingInfo = {
      availableLots,
      totalLots,
      hasFastDc: dcTotal > 0 || (maxPowerKw !== null && maxPowerKw >= 43),
      maxPowerKw,
      acTotal,
      dcTotal,
      operators: [...operatorsSet],
      minPriceKwh: prices.length > 0 ? Math.min(...prices) : null,
      maxPriceKwh: prices.length > 0 ? Math.max(...prices) : null,
      position: position || undefined,
      operationHours: operationHours || undefined,
      connectors,
      lastUpdated,
    }

    return {
      ...cp,
      evCharging,
    }
  })
}

/**
 * Estimates realistic energy added (kWh) and charging cost for a planned stay
 * duration, capped at a typical 60 kWh top-up session.
 */
export function estimateEvChargeForStay(
  ev: EvChargingInfo,
  durationMinutes: number,
): { kwh: number; powerKw: number; estCost: number | null } | null {
  const powerKw = ev.maxPowerKw
  if (!powerKw || powerKw <= 0 || durationMinutes <= 0) return null

  // For long stays (>90m), AC charging (7.4–22 kW) is typical; cap total session at 60 kWh
  const effectiveKw = ev.hasFastDc ? Math.min(powerKw, 100) : Math.min(powerKw, 22)
  const rawKwh = effectiveKw * (durationMinutes / 60) * 0.9 // ~90% charging efficiency
  const kwh = Number(Math.min(60, rawKwh).toFixed(1))
  const estCost =
    ev.minPriceKwh !== null ? Number((kwh * ev.minPriceKwh).toFixed(2)) : null

  return { kwh, powerKw: effectiveKw, estCost }
}

/**
 * Client-side helper to fetch nearby live EV charging stations from /api/ev-charging.
 */
export async function fetchNearbyEvStations(
  lat: number,
  lng: number,
  radiusKm = 1.2,
): Promise<{ stations: EvStation[]; lastUpdated: string | null }> {
  try {
    const res = await fetch(
      `/api/ev-charging?lat=${lat}&lng=${lng}&radiusKm=${radiusKm}`,
    )
    if (!res.ok) return { stations: [], lastUpdated: null }
    const data = await res.json()
    return {
      stations: Array.isArray(data?.stations) ? (data.stations as EvStation[]) : [],
      lastUpdated: typeof data?.lastUpdated === "string" ? data.lastUpdated : null,
    }
  } catch {
    return { stations: [], lastUpdated: null }
  }
}
