import { describe, it, expect, vi, afterEach } from "vitest"
import { mergeSearchResults, searchLocalMalls } from "@/lib/mall-search"
import { GET as searchApiGet } from "@/app/api/search/route"

afterEach(() => {
  vi.restoreAllMocks()
})

describe("searchLocalMalls — Instant curated mall search", () => {
  it("matches i12 Katong by name with verified entrance coordinates", () => {
    const results = searchLocalMalls("i12 katong")
    expect(results.length).toBeGreaterThan(0)
    expect(results[0].name).toBe("i12 Katong")
    expect(results[0].lat).toBeCloseTo(1.30544, 4)
    expect(results[0].lng).toBeCloseTo(103.90521, 4)
  })

  it("matches i12 Katong by Singapore postal code (428802)", () => {
    const results = searchLocalMalls("428802")
    expect(results.length).toBeGreaterThan(0)
    expect(results[0].name).toBe("i12 Katong")
  })

  it("matches Bedok Mall, Jewel Changi Airport, and East/NE/North malls", () => {
    expect(searchLocalMalls("Bedok Mall")[0]?.name).toBe("Bedok Mall")
    expect(searchLocalMalls("Jewel")[0]?.name).toBe("Jewel Changi Airport")
    expect(searchLocalMalls("Pasir Ris Mall")[0]?.name).toBe("Pasir Ris Mall")
    expect(searchLocalMalls("AMK Hub")[0]?.name).toBe("AMK Hub")
    expect(searchLocalMalls("Woods Square")[0]?.name).toBe("Woods Square")
  })

  it("returns empty array for single-character queries", () => {
    expect(searchLocalMalls("a")).toEqual([])
    expect(searchLocalMalls(" ")).toEqual([])
  })
})

describe("mergeSearchResults — Deduplication", () => {
  it("keeps local mall matches first and deduplicates matching remote results", () => {
    const local = [
      {
        lat: 1.30544,
        lng: 103.90521,
        name: "i12 Katong",
        address: "112 East Coast Road, Singapore 428802",
      },
    ]
    const remote = [
      {
        lat: 1.3052,
        lng: 103.9051,
        name: "i12 Katong",
        address: "112 East Coast Road",
      },
      {
        lat: 1.3059,
        lng: 103.9045,
        name: "Katong V",
        address: "30 East Coast Road",
      },
    ]

    const merged = mergeSearchResults(local, remote)
    expect(merged).toHaveLength(2)
    expect(merged[0].name).toBe("i12 Katong")
    expect(merged[0].lat).toBe(1.30544)
    expect(merged[1].name).toBe("Katong V")
  })
})

describe("/api/search — OneMap primary with Nominatim SG fallback", () => {
  it("returns empty results for queries shorter than 2 characters", async () => {
    const req = new Request("http://localhost:3000/api/search?q=a")
    const res = await searchApiGet(req)
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.results).toEqual([])
  })

  it("falls back to OpenStreetMap Nominatim when OneMap returns 401 Unauthorized", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ message: "Unauthorized" }), {
          status: 401,
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify([
            {
              lat: "1.30516",
              lon: "103.90507",
              name: "i12 Katong",
              display_name: "i12 Katong, 112, East Coast Road, Marine Parade, Singapore",
            },
          ]),
          { status: 200 },
        ),
      )

    const req = new Request("http://localhost:3000/api/search?q=i12%20Katong", {
      headers: { "x-forwarded-for": "10.0.0.42" },
    })
    const res = await searchApiGet(req)
    expect(res.status).toBe(200)

    const body = await res.json()
    expect(body.source).toBe("nominatim")
    expect(body.results).toHaveLength(1)
    expect(body.results[0].name).toBe("i12 Katong")
    expect(body.results[0].lat).toBeCloseTo(1.30516, 4)
    expect(body.results[0].lng).toBeCloseTo(103.90507, 4)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
