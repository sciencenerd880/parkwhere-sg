import { checkRateLimit, getClientIp } from "@/lib/rate-limit"
import { haversineDistance } from "@/lib/haversine"
import {
  extractLtaEvBatchLink,
  normalizeEvBatchStations,
} from "@/lib/ev-charging"
import type { EvStation } from "@/types"

const WINDOW_MS = 60_000
const WINDOW_MAX = 60
const hits = new Map<string, { count: number; reset: number }>()

const CACHE_TTL_MS = 5 * 60 * 1000 // Matches LTA's 5-minute EVCBatch cadence
const LTA_EVC_BATCH_URL = "https://datamall2.mytransport.sg/ltaodataservice/EVCBatch"

let cachedStations: EvStation[] = []
let cachedAtMs = 0
let inFlightRefresh: Promise<EvStation[]> | null = null

export const dynamic = "force-dynamic"

async function fetchLiveEvBatch(): Promise<EvStation[]> {
  const apiKey = process.env.LTA_ACCOUNT_KEY
  if (!apiKey) return []

  const metaRes = await fetch(LTA_EVC_BATCH_URL, {
    headers: {
      AccountKey: apiKey,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(8000),
  })
  if (!metaRes.ok) {
    throw new Error(`LTA EVCBatch metadata failed (${metaRes.status})`)
  }

  const metaPayload = await metaRes.json()
  const downloadUrl = extractLtaEvBatchLink(metaPayload)
  if (!downloadUrl) {
    throw new Error("LTA EVCBatch download link missing or disallowed")
  }

  const batchRes = await fetch(downloadUrl, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(12000),
  })
  if (!batchRes.ok) {
    throw new Error(`LTA EVCBatch download failed (${batchRes.status})`)
  }

  const batchPayload = await batchRes.json()
  return normalizeEvBatchStations(batchPayload)
}

async function getStationsWithCache(): Promise<{
  stations: EvStation[]
  lastUpdated: string | null
  source: "lta" | "stale" | "unavailable"
}> {
  const now = Date.now()
  if (cachedStations.length > 0 && now - cachedAtMs < CACHE_TTL_MS) {
    return {
      stations: cachedStations,
      lastUpdated: new Date(cachedAtMs).toISOString(),
      source: "lta",
    }
  }

  if (!inFlightRefresh) {
    inFlightRefresh = fetchLiveEvBatch()
      .then((fresh) => {
        if (fresh.length > 0) {
          cachedStations = fresh
          cachedAtMs = Date.now()
        }
        return cachedStations
      })
      .finally(() => {
        inFlightRefresh = null
      })
  }

  try {
    const stations = await inFlightRefresh
    if (stations.length > 0) {
      return {
        stations,
        lastUpdated: new Date(cachedAtMs).toISOString(),
        source: "lta",
      }
    }
  } catch {
    if (cachedStations.length > 0) {
      return {
        stations: cachedStations,
        lastUpdated: new Date(cachedAtMs).toISOString(),
        source: "stale",
      }
    }
  }

  return { stations: [], lastUpdated: null, source: "unavailable" }
}

export async function GET(request: Request) {
  const ip = getClientIp(request)
  const { ok, retryAfter } = checkRateLimit(
    hits,
    ip,
    Date.now(),
    WINDOW_MAX,
    WINDOW_MS,
  )
  if (!ok) {
    return Response.json(
      { error: "Too many requests", stations: [] },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    )
  }

  const { searchParams } = new URL(request.url)
  const latParam = searchParams.get("lat")
  const lngParam = searchParams.get("lng")
  const radiusParam = searchParams.get("radiusKm")

  const { stations, lastUpdated, source } = await getStationsWithCache()

  let filtered = stations
  if (latParam !== null && lngParam !== null) {
    const lat = Number.parseFloat(latParam)
    const lng = Number.parseFloat(lngParam)
    const radiusKm = Math.min(
      5,
      Math.max(0.2, Number.parseFloat(radiusParam ?? "1.2") || 1.2),
    )

    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      filtered = stations.filter(
        (st) => haversineDistance(lat, lng, st.lat, st.lng) <= radiusKm,
      )
    }
  }

  return Response.json(
    {
      stations: filtered,
      totalInRadius: filtered.length,
      lastUpdated,
      source,
    },
    { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=240" } },
  )
}
