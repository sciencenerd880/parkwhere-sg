import type { OneMapSearchResult } from "@/types"

const ONEMAP_REVGEOCODE_URL = "https://www.onemap.gov.sg/api/public/revgeocode"

export async function searchDestination(
  query: string,
): Promise<OneMapSearchResult[]> {
  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error("Destination search failed")

  const data = await res.json()
  if (!Array.isArray(data?.results)) return []

  return data.results as OneMapSearchResult[]
}

export async function reverseGeocode(
  lat: number,
  lng: number,
): Promise<OneMapSearchResult | null> {
  const url = `${ONEMAP_REVGEOCODE_URL}?location=${lat},${lng}&buffer=100&addressType=All&otherFeatures=N`

  try {
    const res = await fetch(url)
    if (!res.ok) return null

    const data = await res.json()
    const info = data?.GeocodeInfo?.[0]
    if (!info) return null

    const address = info.ADDRESS || `${info.BLOCK || ""} ${info.ROAD || ""}`.trim()
    return {
      lat,
      lng,
      name: info.BUILDINGNAME || address || "My Location",
      address: address || "Current location",
    }
  } catch {
    return null
  }
}
