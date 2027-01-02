import { checkRateLimit, getClientIp } from "@/lib/rate-limit"
import type { OneMapSearchResult } from "@/types"

const WINDOW_MS = 60_000
const WINDOW_MAX = 60 // 60 search requests/min/IP
const hits = new Map<string, { count: number; reset: number }>()

const ONEMAP_SEARCH_URL = "https://www.onemap.gov.sg/api/common/elastic/search"
const NOMINATIM_SEARCH_URL = "https://nominatim.openstreetmap.org/search"

export const dynamic = "force-dynamic"

interface NominatimItem {
  lat: string
  lon: string
  name?: string
  display_name?: string
  address?: {
    road?: string
    house_number?: string
    postcode?: string
    suburb?: string
  }
}

async function queryOneMap(query: string): Promise<OneMapSearchResult[] | null> {
  const url = `${ONEMAP_SEARCH_URL}?searchVal=${encodeURIComponent(query)}&returnGeom=Y&getAddrDetails=Y&pageNum=1`
  const headers: Record<string, string> = { Accept: "application/json" }
  if (process.env.ONEMAP_API_TOKEN) {
    headers.Authorization = process.env.ONEMAP_API_TOKEN
  }

  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(4000) })
    if (!res.ok) return null

    const data = await res.json()
    if (!Array.isArray(data?.results)) return []

    return data.results
      .slice(0, 8)
      .map((r: Record<string, string>) => ({
        lat: parseFloat(r.LATITUDE),
        lng: parseFloat(r.LONGITUDE),
        name:
          (r.BUILDING && r.BUILDING !== "NIL" ? r.BUILDING : "") ||
          r.ROAD_NAME ||
          r.BLK_NO ||
          r.ADDRESS ||
          "",
        address: r.ADDRESS || "",
      }))
      .filter(
        (r: OneMapSearchResult) =>
          Number.isFinite(r.lat) && Number.isFinite(r.lng),
      )
  } catch {
    return null
  }
}

async function queryNominatim(query: string): Promise<OneMapSearchResult[]> {
  const url = `${NOMINATIM_SEARCH_URL}?format=jsonv2&countrycodes=sg&addressdetails=1&limit=8&q=${encodeURIComponent(query)}`

  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "ParkWhereSG/1.0 (https://parkwhere-sg.vercel.app)",
      },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return []

    const data = (await res.json()) as NominatimItem[]
    if (!Array.isArray(data)) return []

    return data
      .map((item) => {
        const lat = parseFloat(item.lat)
        const lng = parseFloat(item.lon)
        const display = item.display_name || ""
        const primaryName =
          item.name ||
          display.split(",")[0]?.trim() ||
          item.address?.road ||
          query
        // Trim trailing ", Singapore" noise for cleaner display
        const cleanAddress = display.replace(/,\s*Singapore$/i, "").trim()

        return {
          lat,
          lng,
          name: primaryName,
          address: cleanAddress || display,
        }
      })
      .filter((r) => Number.isFinite(r.lat) && Number.isFinite(r.lng))
  } catch {
    return []
  }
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
      { error: "Too many requests", results: [] },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    )
  }

  const rawQuery = new URL(request.url).searchParams.get("q") ?? ""
  const query = rawQuery.trim()
  if (query.length < 2 || query.length > 120) {
    return Response.json({ results: [] })
  }

  // 1. Try OneMap first (supports optional ONEMAP_API_TOKEN env var)
  const oneMapResults = await queryOneMap(query)
  if (oneMapResults !== null) {
    return Response.json(
      { results: oneMapResults, source: "onemap" },
      { headers: { "Cache-Control": "public, max-age=300" } },
    )
  }

  // 2. Fallback to OpenStreetMap Nominatim (Singapore-scoped) if OneMap returns 401/error
  const nominatimResults = await queryNominatim(query)
  return Response.json(
    { results: nominatimResults, source: "nominatim" },
    { headers: { "Cache-Control": "public, max-age=300" } },
  )
}
