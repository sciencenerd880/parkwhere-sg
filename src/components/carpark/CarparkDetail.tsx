"use client"

import { useState, useCallback, useEffect } from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"
import { useParkingStore } from "@/store/useParkingStore"
import { getAvailabilityStatus } from "@/lib/carpark-utils"
import { buildNavigationUrl } from "@/lib/navigation"
import { estimateEvChargeForStay } from "@/lib/ev-charging"
import { AppleIcon, GoogleMapsIcon, WazeIcon } from "@/components/icons"
import { Car, ChevronDown, ChevronLeft, Clock, CornerUpRight, Heart, MapPin, Navigation, Zap } from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import HeartAnimation from "./HeartAnimation"
import Odometer from "@/components/ui/Odometer"

function formatTimeAgo(timestamp: string): string {
  const now = Date.now()
  const then = new Date(timestamp).getTime()
  const diffMin = Math.floor((now - then) / 60000)
  if (diffMin < 1) return "Just now"
  if (diffMin === 1) return "1 min ago"
  if (diffMin < 60) return `${diffMin} min ago`
  const diffHrs = Math.floor(diffMin / 60)
  return `${diffHrs}h ago`
}

const statusColor: Record<string, string> = {
  healthy: "text-neutral-900",
  limited: "text-amber-600",
  very_limited: "text-amber-600",
  full: "text-rose-600",
  unknown: "text-neutral-400",
}

export default function CarparkDetail() {
  const {
    selectedCarpark,
    setSelectedCarpark,
    favorites,
    toggleFavorite,
    parkedCar,
    parkingDurationMinutes,
    setIsParkedCaptureOpen,
    setIsParkedPassOpen,
  } = useParkingStore()
  const [navMenuForId, setNavMenuForId] = useState<string | null>(null)
  const [showHeartAnim, setShowHeartAnim] = useState(false)
  const [rateDetailsForId, setRateDetailsForId] = useState<string | null>(null)

  const selectedId = selectedCarpark?.carparkNo ?? null
  const showNavMenu = selectedId !== null && navMenuForId === selectedId
  const showRateDetails = selectedId !== null && rateDetailsForId === selectedId

  const setShowNavMenu = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setNavMenuForId((prev) => {
        const isOpen = selectedId !== null && prev === selectedId
        const resolved = typeof next === "function" ? next(isOpen) : next
        return resolved ? selectedId : null
      })
    },
    [selectedId],
  )

  const setShowRateDetails = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setRateDetailsForId((prev) => {
        const isOpen = selectedId !== null && prev === selectedId
        const resolved = typeof next === "function" ? next(isOpen) : next
        return resolved ? selectedId : null
      })
    },
    [selectedId],
  )

  useEffect(() => {
    if (!showNavMenu) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavMenuForId(null)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [showNavMenu])

  const handleFavouriteToggle = useCallback(() => {
    const isCurrentlyFav = favorites.includes(selectedCarpark?.carparkNo ?? "")
    toggleFavorite(selectedCarpark!.carparkNo)
    if (!isCurrentlyFav) setShowHeartAnim(true)
    trackEvent("favorite_toggled", {
      carparkNo: selectedCarpark?.carparkNo,
      action: isCurrentlyFav ? "remove" : "add",
    })
  }, [favorites, selectedCarpark, toggleFavorite])

  if (!selectedCarpark) return null

  const cp = selectedCarpark
  const status = getAvailabilityStatus(cp.lotsAvailable)
  const isMallRatesOnly = status === "unknown" && Boolean(cp.isMall)
  const isFav = favorites.includes(cp.carparkNo)
  const isParkedHere = parkedCar?.carparkNo === cp.carparkNo

  const handleNavigate = (app: "google" | "apple" | "waze") => {
    const url = buildNavigationUrl(cp, app)
    trackEvent("navigate_clicked", {
      carparkNo: cp.carparkNo,
      agency: cp.agency,
      app,
    })
    window.open(url, "_blank")
    setShowNavMenu(false)
  }

  const hasExtraRateDetails =
    Boolean(cp.remarks) || (Boolean(cp.rateBreakdown) && (cp.rateBreakdown?.length ?? 0) > 0)

  return (
    <div className="m-3 mb-0 rounded-2xl bg-white border border-neutral-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-3.5 animate-card-enter relative">
      <div className="flex items-center justify-between mb-2">
        <button
          type="button"
          onClick={() => setSelectedCarpark(null)}
          className="flex items-center gap-1 text-[12px] font-medium text-neutral-500 hover:text-neutral-900 active:scale-95 transition-all"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to list
        </button>

        <div className="flex items-center gap-1.5">
          {cp.agency && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-neutral-100 text-neutral-700 border border-neutral-200/60">
              {cp.agency}
            </span>
          )}
          <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {cp.distance.toFixed(2)} km
          </span>
        </div>
      </div>

      <h2 className="text-[15px] font-bold tracking-tight text-neutral-900 leading-snug">
        {cp.address}
      </h2>

      {cp.entranceLabel && (
        <p className="text-[11px] font-medium text-[#007AFF] mt-1 flex items-center gap-1 leading-snug">
          <CornerUpRight className="h-3 w-3 shrink-0" />
          <span>{cp.entranceLabel}</span>
        </p>
      )}

      {cp.lastUpdated && (
        <p className="text-[10px] font-medium text-neutral-400 mt-0.5 flex items-center gap-1.5">
          <Clock className="h-3 w-3" />
          Updated {formatTimeAgo(cp.lastUpdated)}
        </p>
      )}

      {/* Cupertino-style Availability Metric */}
      <div className="mt-2.5 p-3 rounded-xl bg-neutral-50/80 border border-neutral-100 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold text-neutral-400 block mb-0.5">
            {isMallRatesOnly ? "Live Availability" : "Available Lots"}
          </span>
          {isMallRatesOnly ? (
            <div className="text-[13px] font-semibold tracking-tight text-neutral-700">
              Not published by LTA
            </div>
          ) : (
            <div className="flex items-baseline gap-1.5">
              <Odometer
                value={cp.lotsAvailable}
                className={cn(
                  "text-[28px] leading-none font-bold tracking-tight",
                  statusColor[status],
                )}
              />
              {cp.totalLots !== null && (
                <span className="text-[12px] font-medium text-neutral-400">
                  / {cp.totalLots} total
                </span>
              )}
            </div>
          )}
        </div>

        <div className="text-right">
          <span
            className={cn(
              "px-2.5 py-1 rounded-full text-[10px] font-semibold inline-flex items-center gap-1.5",
              status === "healthy" && "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
              (status === "limited" || status === "very_limited") && "bg-amber-500/10 text-amber-700 border border-amber-500/20",
              status === "full" && "bg-rose-500/10 text-rose-700 border border-rose-500/20",
              isMallRatesOnly && "bg-indigo-500/10 text-indigo-700 border border-indigo-500/20",
              status === "unknown" && !isMallRatesOnly && "bg-neutral-100 text-neutral-500",
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                status === "healthy" && "bg-emerald-500",
                (status === "limited" || status === "very_limited") && "bg-amber-500",
                status === "full" && "bg-rose-500",
                isMallRatesOnly && "bg-indigo-500",
                status === "unknown" && !isMallRatesOnly && "bg-neutral-400",
              )}
            />
            {status === "healthy"
              ? "Available"
              : status === "limited" || status === "very_limited"
                ? "Filling Fast"
                : status === "full"
                  ? "Full"
                  : isMallRatesOnly
                    ? "Rates & Entrance"
                    : "Unknown"}
          </span>
        </div>
      </div>

      {/* Glanceable Decluttered Pricing Pill */}
      {(cp.rateUnverified ||
        (cp.estimatedCost !== undefined && cp.estimatedCost !== null)) && (
        <div className="mt-2 rounded-xl bg-neutral-50/80 border border-neutral-200/60 p-2.5 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              {cp.rateUnverified ? (
                <span className="text-[12px] font-semibold text-neutral-500 tracking-tight">
                  Rates unverified
                </span>
              ) : (
                <>
                  <span className="text-[14px] font-black text-neutral-900 tracking-tight shrink-0">
                    {cp.estimatedCost === 0 ? (
                      <span className="text-emerald-600">Free</span>
                    ) : (
                      `~$${cp.estimatedCost!.toFixed(2)}`
                    )}
                  </span>
                  <span className="text-neutral-300 text-xs">•</span>
                  <span className="text-[11px] font-medium text-neutral-600 truncate">
                    {cp.rateSummary ||
                      (cp.isMall ? "Mall Evening / Per Entry" : "HDB Standard ($1.20/hr)")}
                  </span>
                </>
              )}
              {cp.isMall && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-200/60 shrink-0">
                  Mall
                </span>
              )}
            </div>

            {hasExtraRateDetails && (
              <button
                type="button"
                onClick={() => setShowRateDetails((v) => !v)}
                className="flex items-center gap-1 text-[11px] font-medium text-neutral-500 hover:text-neutral-900 px-1.5 py-0.5 rounded-md hover:bg-neutral-200/60 transition-all shrink-0 ml-1.5"
              >
                <span>{showRateDetails ? "Hide" : "Details"}</span>
                <ChevronDown
                  className={cn(
                    "h-3 w-3 transition-transform duration-200",
                    showRateDetails && "rotate-180",
                  )}
                />
              </button>
            )}
          </div>

          {cp.perEntryNudge && (
            <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px] font-semibold text-amber-800 leading-snug">
              ⏱ {cp.perEntryNudge}
            </div>
          )}

          {/* On-Demand Rate Breakdown Drawer */}
          {showRateDetails && (
            <div className="mt-2 pt-2 border-t border-neutral-200/60 flex flex-col gap-1.5 animate-in fade-in duration-150">
              {cp.rateBreakdown && cp.rateBreakdown.length > 0 && (
                <div className="flex flex-col gap-1">
                  {cp.rateBreakdown.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center text-[11px] font-medium text-neutral-600 leading-tight"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mr-2 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              )}
              {cp.remarks && (
                <p className="text-[10px] text-neutral-500 leading-relaxed bg-white/70 p-2 rounded-lg border border-neutral-100">
                  ℹ️ {cp.remarks}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* EV Charging Station Panel (Live LTA EVCBatch 5-min telemetry) */}
      {cp.evCharging && cp.evCharging.totalLots > 0 && (() => {
        const ev = cp.evCharging
        const stayEst = estimateEvChargeForStay(ev, parkingDurationMinutes)
        const priceLabel =
          ev.minPriceKwh !== null
            ? ev.maxPriceKwh !== null && ev.maxPriceKwh > ev.minPriceKwh
              ? `$${ev.minPriceKwh.toFixed(2)}–$${ev.maxPriceKwh.toFixed(2)}/kWh`
              : `$${ev.minPriceKwh.toFixed(2)}/kWh`
            : "Check app"
        const stayHrs =
          parkingDurationMinutes % 60 === 0
            ? `${parkingDurationMinutes / 60}h`
            : `${Math.floor(parkingDurationMinutes / 60)}h ${parkingDurationMinutes % 60}m`

        return (
          <div className="mt-2 rounded-xl bg-teal-50/60 border border-teal-200/70 p-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
                  <Zap className="h-3 w-3 fill-current" />
                </span>
                <span className="text-[12px] font-bold text-neutral-900 tracking-tight">
                  EV Charging
                </span>
                {ev.hasFastDc && (
                  <span className="px-1.5 py-0.5 rounded-md text-[9.5px] font-bold uppercase tracking-wider bg-teal-600/10 text-teal-800 border border-teal-600/20">
                    DC Fast
                  </span>
                )}
              </div>

              <span
                className={cn(
                  "px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums border",
                  ev.availableLots > 0
                    ? "bg-white text-teal-700 border-teal-300/80"
                    : "bg-amber-50 text-amber-700 border-amber-300/80",
                )}
              >
                {ev.availableLots} / {ev.totalLots} {ev.totalLots === 1 ? "lot" : "lots"} free
              </span>
            </div>

            {/* Key EV Decision Specs */}
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px]">
              <div className="bg-white/80 rounded-lg px-2 py-1.5 border border-teal-100">
                <span className="text-[9.5px] font-semibold uppercase tracking-wider text-neutral-400 block">
                  Max Speed
                </span>
                <span className="font-bold text-neutral-900">
                  {ev.maxPowerKw ? `${Math.round(ev.maxPowerKw)} kW` : "AC/DC"}
                  {ev.dcTotal > 0 && ev.acTotal > 0
                    ? ` (${ev.dcTotal} DC · ${ev.acTotal} AC)`
                    : ev.dcTotal > 0
                      ? " DC"
                      : " AC"}
                </span>
              </div>

              <div className="bg-white/80 rounded-lg px-2 py-1.5 border border-teal-100">
                <span className="text-[9.5px] font-semibold uppercase tracking-wider text-neutral-400 block">
                  Tariff
                </span>
                <span className="font-bold text-neutral-900 tabular-nums">
                  {priceLabel}
                </span>
              </div>
            </div>

            {/* Operators & Location / Hours */}
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] text-neutral-600">
              {ev.operators.length > 0 && (
                <span>
                  <strong className="font-semibold text-neutral-800">Network:</strong>{" "}
                  {ev.operators.slice(0, 3).join(", ")}
                </span>
              )}
              {ev.position && (
                <span>
                  • <strong className="font-semibold text-neutral-800">Deck:</strong> {ev.position}
                </span>
              )}
              {ev.operationHours && (
                <span>• {ev.operationHours}</span>
              )}
            </div>

            {/* Per-Connector Live Availability Breakdown */}
            {ev.connectors.length > 0 && (
              <div className="mt-2 pt-1.5 border-t border-teal-200/60 flex flex-col gap-1">
                {ev.connectors.slice(0, 4).map((conn, idx) => (
                  <div
                    key={`${conn.plugType}-${conn.powerKw}-${conn.operator}-${idx}`}
                    className="flex items-center justify-between text-[10.5px] tabular-nums"
                  >
                    <span className="text-neutral-700 font-medium truncate pr-2">
                      {conn.plugType}
                      {conn.powerKw ? ` • ${Math.round(conn.powerKw)} kW` : ""}
                      {conn.powerType !== "Unknown" ? ` ${conn.powerType}` : ""}
                      {conn.operator ? ` (${conn.operator})` : ""}
                    </span>
                    <span className="shrink-0 font-semibold text-neutral-800">
                      <span className={conn.available > 0 ? "text-teal-700" : "text-amber-700"}>
                        {conn.available}/{conn.total} free
                      </span>
                      {conn.priceKwh !== null ? ` • $${conn.priceKwh.toFixed(2)}` : ""}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Stay-Based Charge Estimate & Idle Fee Reminder */}
            {stayEst && (
              <p className="mt-2 text-[10px] text-teal-900/80 bg-white/75 rounded-lg px-2 py-1.5 border border-teal-100 leading-snug">
                ⚡ Est. for {stayHrs} stay: <strong>+{stayEst.kwh} kWh</strong>
                {stayEst.estCost !== null ? ` (~$${stayEst.estCost.toFixed(2)})` : ""}
                {" • "}Unplug promptly after charging to avoid operator idle fees.
              </p>
            )}
          </div>
        )
      })()}

      {/* Adaptive Unified Action Bar (Concept A: Split-Pill) */}
      <div className="flex items-center gap-2 mt-2.5 relative">
        {showNavMenu &&
          typeof document !== "undefined" &&
          createPortal(
            <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-3 md:p-4 animate-in fade-in duration-150">
              <div
                className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
                onClick={() => setShowNavMenu(false)}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Choose Navigation App"
                className="relative z-10 w-full max-w-sm bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.22)] border border-neutral-200/80 p-2.5 flex flex-col gap-1 animate-in slide-in-from-bottom-4 md:zoom-in-95 duration-150"
              >
                <div className="px-3 pt-1.5 pb-1 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Choose Navigation App
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate("google")}
                  className="flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-neutral-100 active:scale-[0.98] transition-all text-sm font-semibold text-neutral-900 w-full text-left"
                >
                  <GoogleMapsIcon className="w-5 h-5 text-[#4285F4]" />
                  Google Maps
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate("apple")}
                  className="flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-neutral-100 active:scale-[0.98] transition-all text-sm font-semibold text-neutral-900 w-full text-left"
                >
                  <AppleIcon className="w-5 h-5 text-black" />
                  Apple Maps
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate("waze")}
                  className="flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-neutral-100 active:scale-[0.98] transition-all text-sm font-semibold text-neutral-900 w-full text-left"
                >
                  <WazeIcon className="w-5 h-5 text-[#33CCFF]" />
                  Waze
                </button>
                <button
                  type="button"
                  onClick={() => setShowNavMenu(false)}
                  className="mt-1 py-2.5 rounded-2xl bg-neutral-100 hover:bg-neutral-200/80 text-xs font-bold text-neutral-600 active:scale-[0.98] transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>,
            document.body,
          )}

        {isParkedHere ? (
          <>
            {/* Active Session Pass Pill */}
            <button
              type="button"
              onClick={() => setIsParkedPassOpen(true)}
              className="flex-1 h-11 px-3 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100/70 text-blue-800 text-[12px] font-bold tracking-tight flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all truncate"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0" />
              <span className="truncate">
                Pass · {parkedCar?.deck ? `Deck ${parkedCar.deck}` : "Parked"}
              </span>
            </button>

            {/* Quick Directions / Nav button */}
            <button
              type="button"
              onClick={() => setShowNavMenu((v) => !v)}
              title="Navigate to carpark"
              className="h-11 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-all shrink-0"
            >
              <Navigation className="h-3.5 w-3.5 text-tesla-blue fill-current" />
              <span>Nav</span>
            </button>
          </>
        ) : (
          <>
            {/* Start Navigation Primary Button (~65% width) */}
            <button
              type="button"
              onClick={() => setShowNavMenu((v) => !v)}
              className="flex-1 h-11 rounded-xl bg-[#007AFF] text-white text-[13px] font-semibold tracking-tight flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(0,122,255,0.25)] hover:bg-[#0056C6] active:scale-[0.98] transition-all"
            >
              <Navigation className="h-4 w-4 fill-current" />
              <span>Navigate</span>
            </button>

            {/* Save Spot Memory Button */}
            <button
              type="button"
              onClick={() => setIsParkedCaptureOpen(true)}
              title="Save parking spot"
              className="h-11 px-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200/80 border border-neutral-200/70 text-neutral-800 text-[12px] font-semibold tracking-tight flex items-center justify-center gap-1.5 active:scale-95 transition-all shrink-0"
            >
              <Car className="h-3.5 w-3.5 text-neutral-700" />
              <span>Save Spot</span>
            </button>
          </>
        )}

        {/* Favorite Heart Button (~15% width) */}
        <div className="relative h-11 w-11 shrink-0">
          {showHeartAnim && (
            <HeartAnimation onComplete={() => setShowHeartAnim(false)} />
          )}
          <button
            type="button"
            onClick={handleFavouriteToggle}
            aria-label="Save carpark"
            className={cn(
              "h-11 w-11 rounded-xl border flex items-center justify-center transition-all active:scale-90",
              isFav
                ? "bg-red-50 border-red-200 text-red-600"
                : "bg-neutral-50 border-neutral-200/80 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100",
            )}
          >
            <Heart
              className={cn("h-4 w-4 transition-all", isFav && "fill-current scale-110")}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
