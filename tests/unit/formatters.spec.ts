import { describe, it, expect } from "vitest"
import {
  formatCarparkTitle,
  formatDistance,
  formatOperatorName,
  formatPlugShortName,
} from "@/lib/formatters"

describe("Display formatters — Clean Singapore driver UX", () => {
  it("normalizes raw ACRA EV operator legal strings into crisp brand names", () => {
    expect(formatOperatorName("FASTPARKNCHARGE PTE. LTD.")).toBe("FastPark")
    expect(formatOperatorName("SP MOBILITY PTE. LTD.")).toBe("SP")
    expect(formatOperatorName("SHELL SINGAPORE PTE. LTD.")).toBe("Shell")
    expect(formatOperatorName("VOLT SINGAPORE PTE. LTD.")).toBe("Volt")
    expect(formatOperatorName("NOVOWATT PTE. LTD.")).toBe("NovoWatt")
    expect(formatOperatorName("CHARGE+ PTE. LTD.")).toBe("Charge+")
    expect(formatOperatorName("CDG ENGIE PTE. LTD.")).toBe("CDG Engie")
  })

  it("converts raw all-caps gov.sg URA/HDB names to clean human titles while preserving mixed-case mall names", () => {
    expect(formatCarparkTitle("ANGULLIA PARK OFF ST")).toBe("Angullia Park Open-Air")
    expect(formatCarparkTitle("JOO CHIAT RD OFF ST")).toBe("Joo Chiat Rd Open-Air")
    expect(formatCarparkTitle("BLK 700 ANG MO KIO AVENUE 6")).toBe("Blk 700 Ang Mo Kio Ave 6")
    expect(formatCarparkTitle("i12 Katong Car Park")).toBe("i12 Katong Car Park")
    expect(formatCarparkTitle("ION Orchard")).toBe("ION Orchard")
  })

  it("formats sub-1km distances in meters and >=1km in km", () => {
    expect(formatDistance(0.08)).toBe("80m")
    expect(formatDistance(0.29)).toBe("290m")
    expect(formatDistance(1.24)).toBe("1.2 km")
  })

  it("shortens LTA plug labels cleanly", () => {
    expect(formatPlugShortName("Combo 2")).toBe("CCS2")
    expect(formatPlugShortName("CCS2")).toBe("CCS2")
    expect(formatPlugShortName("Type 2")).toBe("Type 2")
  })
})
