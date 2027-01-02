"use client"

import { useState, useCallback, useEffect } from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"
import { useParkingStore } from "@/store/useParkingStore"
import { getAvailabilityStatus } from "@/lib/carpark-utils"
import { buildNavigationUrl, type NavigationApp } from "@/lib/navigation"
import { formatCarparkTitle, formatDistance } from "@/lib/formatters"
import { AppleIcon, GoogleMapsIcon, WazeIcon } from "@/components/icons"
import {
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CornerUpRight,
  Heart,
  Navigation,
  Zap,
} from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import HeartAnimation from "./HeartAnimation"
import EvTelemetryCard from "./EvTelemetryCard"

function formatTimeAgo(timestamp: string): string {
  const now = Date.now()
  const then = new Date(timestamp).getTime()
  const diffMin = Math.floor((now - then) / 60000)
  if (diffMin < 1) return "Live"
  if (diffMin === 1) return "1m ago"
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHrs = Math.floor(diffMin / 60)
  return `${diffHrs}h ago`
}

const NAV_APP_LABELS: Record<NavigationApp, string> = {
  google: "Google Maps",
  waze: "Waze",
  apple: "Apple Maps",
}

const statusAccent: Record<string, string> = {
  healthy: "text-emerald-700",
  limited: "text-amber-600",
  very_limited: "text-amber-600",
  full: "text-rose-600",
  unknown: "text-neutral-500",
}

type DetailTab = "overview" | "rates" | "ev"

function formatDurationShort(mins: number): string {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (h > 0 && m > 0) return `${h}h ${m}m`
  if (h > 0) return `${h}h`
  return `${m}m`
}

function splitBreakdownLine(line: string): { label: string; value?: string } {
  const idx = line.lastIndexOf(":")
  if (idx === -1) return { label: line }
  const label = line.slice(0, idx).trim()
  const value = line.slice(idx + 1).trim()
  if (!label || !value) return { label: line }
  return { label, value }
}

export default function CarparkDetail() {
  const {
    selectedCarpark,
    setSelectedCarpark,
    favorites,
    toggleFavorite,
    parkedCar,
    preferredNavApp,
    setPreferredNavApp,
    parkingDurationMinutes,
    setIsParkedCaptureOpen,
    setIsParkedPassOpen,
  } = useParkingStore()
  const [navMenuForId, setNavMenuForId] = useState<string | null>(null)
  const [showHeartAnim, setShowHeartAnim] = useState(false)
  const [tabState, setTabState] = useState<{ id: string | null; tab: DetailTab }>({
    id: null,
    tab: "overview",
  })

  const selectedId = selectedCarpark?.carparkNo ?? null
  const showNavMenu = selectedId !== null && navMenuForId === selectedId
  const activeTab: DetailTab = tabState.id === selectedId ? tabState.tab : "overview"

  const setActiveTab = useCallback(
    (tab: DetailTab) => {
      setTabState({ id: selectedId, tab })
    },
    [selectedId],
  )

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

  useEffect(() => {
    if (!showNavMenu) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavMenuForId(null)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [showNavMenu])

  const handleFavouriteToggle = useCallback(() => {
    if (!selectedCarpark) return
    const isCurrentlyFav = favorites.includes(selectedCarpark.carparkNo)
    toggleFavorite(selectedCarpark.carparkNo)
    if (!isCurrentlyFav) setShowHeartAnim(true)
    trackEvent("favorite_toggled", {
      carparkNo: selectedCarpark.carparkNo,
      action: isCurrentlyFav ? "remove" : "add",
    })
  }, [favorites, selectedCarpark, toggleFavorite])

  if (!selectedCarpark) return null

  const cp = selectedCarpark
  const status = getAvailabilityStatus(cp.lotsAvailable)
  const isMallRatesOnly = status === "unknown" && Boolean(cp.isMall)
  const isFav = favorites.includes(cp.carparkNo)
  const isParkedHere = parkedCar?.carparkNo === cp.carparkNo
  const displayTitle = formatCarparkTitle(cp.address, cp.mallName)
  const ev = cp.evCharging && cp.evCharging.totalLots > 0 ? cp.evCharging : null
  const safeTab: DetailTab = activeTab === "ev" && !ev ? "overview" : activeTab

  const handleNavigate = (app: NavigationApp) => {
    setPreferredNavApp(app)
    const url = buildNavigationUrl(cp, app)
    trackEvent("navigate_clicked", {
      carparkNo: cp.carparkNo,
      agency: cp.agency,
      app,
    })
    window.open(url, "_blank")
    setShowNavMenu(false)
  }

  return (
    <div className="bg-white border-b border-neutral-100 md:m-3 md:mb-0 md:rounded-2xl md:border md:border-neutral-200/80 md:shadow-[0_8px_30px_rgba(0,0,0,0.06)] animate-card-enter flex flex-col">
      {/* Main Scrollable Content */}
      <div className="px-4 pt-2.5 pb-3">
        {/* Top Row: Back + Distance + Bookmark */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <button
            type="button"
            onClick={() => setSelectedCarpark(null)}
            className="flex items-center gap-0.5 text-[12px] font-semibold text-neutral-500 hover:text-neutral-900 active:scale-95 transition-all -ml-1"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[12px] font-semibold text-neutral-500 tabular-nums">
              {formatDistance(cp.distance)}
            </span>
            {cp.lastUpdated && (
              <span className="text-[11px] font-medium text-neutral-400 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatTimeAgo(cp.lastUpdated)}
              </span>
            )}
            <div className="relative h-7 w-7 shrink-0">
              {showHeartAnim && (
                <HeartAnimation onComplete={() => setShowHeartAnim(false)} />
              )}
              <button
                type="button"
                onClick={handleFavouriteToggle}
                aria-label="Favourite carpark"
                className={cn(
                  "h-7 w-7 rounded-full flex items-center justify-center transition-all active:scale-90",
                  isFav
                    ? "bg-red-50 text-red-600"
                    : "text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100",
                )}
              >
                <Heart
                  className={cn("h-4 w-4 transition-all", isFav && "fill-current scale-110")}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Title */}
        <h2 className="text-[16.5px] font-bold tracking-tight text-neutral-900 leading-snug">
          {displayTitle}
        </h2>

        {/* Compact 3-Stat Glance Strip (Lots | Est. Cost | Grace/Rate) */}
        <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-xl bg-neutral-50/90 border border-neutral-100 px-3 py-2 tabular-nums">
          <div className="min-w-0">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-neutral-400 block">
              {isMallRatesOnly ? "Status" : "Lots Open"}
            </span>
            {isMallRatesOnly ? (
              <span className="text-[13px] font-semibold text-neutral-500 block mt-0.5 truncate">
                Rates only
              </span>
            ) : (
              <span
                className={cn(
                  "text-[17px] font-extrabold tracking-tight block leading-tight mt-0.5",
                  statusAccent[status],
                )}
              >
                {cp.lotsAvailable === 0 ? "Full" : (cp.lotsAvailable ?? "—")}
              </span>
            )}
          </div>

          <div className="min-w-0 border-l border-neutral-200/70 pl-2.5">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-neutral-400 block">
              Est. ({formatDurationShort(parkingDurationMinutes)})
            </span>
            {cp.rateUnverified ? (
              <span className="text-[12.5px] font-semibold text-neutral-400 block mt-0.5">
                Unverified
              </span>
            ) : (
              <span className="text-[17px] font-extrabold tracking-tight text-neutral-900 block leading-tight mt-0.5">
                {cp.estimatedCost === 0 ? (
                  <span className="text-emerald-600">Free</span>
                ) : cp.estimatedCost !== null && cp.estimatedCost !== undefined ? (
                  `$${cp.estimatedCost.toFixed(2)}`
                ) : (
                  "—"
                )}
              </span>
            )}
          </div>

          <div className="min-w-0 border-l border-neutral-200/70 pl-2.5">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-neutral-400 block">
              {cp.gracePeriodMins ? "Grace" : "Rate"}
            </span>
            <span className="text-[13px] font-bold text-neutral-700 block mt-0.5 truncate">
              {cp.gracePeriodMins
                ? `${cp.gracePeriodMins}m free`
                : cp.rateUnverified
                  ? "Check sign"
                  : cp.rateSummary || "Standard"}
            </span>
          </div>
        </div>

        {/* Segmented iOS Pill Tabs: Overview | Rates | EV */}
        <div
          role="tablist"
          aria-label="Carpark details"
          className="mt-2.5 grid p-0.5 rounded-xl bg-neutral-100/90 border border-neutral-200/40"
          style={{ gridTemplateColumns: ev ? "repeat(3, minmax(0, 1fr))" : "repeat(2, minmax(0, 1fr))" }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={safeTab === "overview"}
            onClick={() => setActiveTab("overview")}
            className={cn(
              "py-1.5 rounded-[10px] text-[12px] font-semibold transition-all",
              safeTab === "overview"
                ? "bg-white text-neutral-900 shadow-xs"
                : "text-neutral-500 hover:text-neutral-800",
            )}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={safeTab === "rates"}
            onClick={() => setActiveTab("rates")}
            className={cn(
              "py-1.5 rounded-[10px] text-[12px] font-semibold transition-all",
              safeTab === "rates"
                ? "bg-white text-neutral-900 shadow-xs"
                : "text-neutral-500 hover:text-neutral-800",
            )}
          >
            Rates
          </button>
          {ev && (
            <button
              type="button"
              role="tab"
              aria-selected={safeTab === "ev"}
              onClick={() => setActiveTab("ev")}
              className={cn(
                "py-1.5 rounded-[10px] text-[12px] font-semibold transition-all inline-flex items-center justify-center gap-1 tabular-nums",
                safeTab === "ev"
                  ? "bg-white text-neutral-900 shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800",
              )}
            >
              <Zap
                className={cn(
                  "h-3 w-3 shrink-0",
                  ev.availableLots > 0
                    ? "text-emerald-600 fill-emerald-600"
                    : "text-amber-500 fill-amber-500",
                )}
              />
              <span>
                EV {ev.availableLots}/{ev.totalLots}
              </span>
            </button>
          )}
        </div>

        {/* TAB 1: OVERVIEW (Zero-scroll essentials on mobile) */}
        {safeTab === "overview" && (
          <div className="mt-2.5 flex flex-col gap-2 animate-in fade-in duration-150">
            {cp.entranceLabel && (
              <div className="flex items-start gap-2 rounded-xl bg-blue-50/55 border border-blue-100/80 px-3 py-2">
                <CornerUpRight className="h-3.5 w-3.5 text-[#007AFF] shrink-0 mt-0.5" />
                <p className="text-[12px] font-medium text-neutral-800 leading-snug">
                  {cp.entranceLabel}
                </p>
              </div>
            )}

            {cp.perEntryNudge && (
              <div className="px-3 py-2 rounded-xl bg-amber-50/90 border border-amber-200/70 text-[11.5px] font-semibold text-amber-800 leading-snug">
                ⏱ {cp.perEntryNudge}
              </div>
            )}

            {ev && (
              <button
                type="button"
                onClick={() => setActiveTab("ev")}
                className="w-full flex items-center justify-between gap-2 rounded-xl bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-200/50 px-3 py-2 text-left transition-colors active:scale-[0.99]"
              >
                <div className="flex items-center gap-1.5 min-w-0 text-[12px] tabular-nums">
                  <Zap className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600 shrink-0" />
                  <span className="font-bold text-emerald-800 shrink-0">
                    {ev.availableLots}/{ev.totalLots} EV open
                  </span>
                  {ev.maxPowerKw && (
                    <span className="text-neutral-500 font-medium truncate">
                      · up to {Math.round(ev.maxPowerKw)}kW{ev.hasFastDc ? " DC" : " AC"}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center shrink-0">
                  Bays
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </button>
            )}

            {/* Compact rate link when Overview has room */}
            {!cp.entranceLabel && !cp.perEntryNudge && !ev && (
              <button
                type="button"
                onClick={() => setActiveTab("rates")}
                className="w-full flex items-center justify-between gap-2 rounded-xl bg-neutral-50 hover:bg-neutral-100/80 border border-neutral-100 px-3 py-2 text-left transition-colors"
              >
                <span className="text-[12px] font-medium text-neutral-600 truncate">
                  {cp.rateUnverified
                    ? "Check onsite gantry signage"
                    : cp.rateSummary || "Standard parking tariff"}
                </span>
                <span className="text-[11px] font-semibold text-neutral-500 inline-flex items-center shrink-0">
                  Breakdown
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </button>
            )}
          </div>
        )}

        {/* TAB 2: RATES (Structured Breakdown + Tariff Notes) */}
        {safeTab === "rates" && (
          <div className="mt-2.5 flex flex-col gap-2 animate-in fade-in duration-150">
            {cp.rateBreakdown && cp.rateBreakdown.length > 0 && (
              <div className="rounded-xl bg-neutral-50/90 border border-neutral-100 divide-y divide-neutral-200/50 px-3">
                {cp.rateBreakdown.map((item, i) => {
                  const { label, value } = splitBreakdownLine(item)
                  return (
                    <div
                      key={i}
                      className="py-1.5 flex items-center justify-between gap-3 text-[12px] tabular-nums"
                    >
                      <span className="text-neutral-600 font-medium">{label}</span>
                      {value && (
                        <span className="font-bold text-neutral-900 shrink-0">{value}</span>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {cp.remarks ? (
              <p className="text-[11.5px] text-neutral-600 leading-relaxed rounded-xl bg-neutral-50/70 border border-neutral-100 px-3 py-2">
                {cp.remarks}
              </p>
            ) : (
              (!cp.rateBreakdown || cp.rateBreakdown.length === 0) && (
                <p className="text-[12px] text-neutral-500 px-1 py-1">
                  {cp.rateUnverified
                    ? "Live rates unavailable — check onsite gantry signage."
                    : cp.rateSummary || "Standard public parking rate applies."}
                </p>
              )
            )}
          </div>
        )}

        {/* TAB 3: EV CHARGING (Dedicated full-focus view) */}
        {safeTab === "ev" && ev && (
          <div className="mt-2.5 animate-in fade-in duration-150">
            <EvTelemetryCard key={cp.carparkNo} ev={ev} embedded />
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar — Always Visible on Mobile 390px Even When Scrolling EV Bays */}
      <div className="sticky bottom-0 z-10 bg-white/95 backdrop-blur-xl border-t border-neutral-100 px-4 py-2.5 flex items-center gap-2 md:rounded-b-2xl">
        {isParkedHere ? (
          <>
            <button
              type="button"
              onClick={() => setIsParkedPassOpen(true)}
              className="flex-1 h-11 px-3 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100/70 text-blue-800 text-[13px] font-bold tracking-tight flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all truncate"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0" />
              <span className="truncate">
                Pass · {parkedCar?.deck ? `Deck ${parkedCar.deck}` : "Parked"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(preferredNavApp)}
              className="h-11 px-3.5 rounded-xl bg-[#007AFF] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all shrink-0"
            >
              <Navigation className="h-3.5 w-3.5 fill-current" />
              <span>Go</span>
            </button>
          </>
        ) : (
          <>
            {/* 1-Tap Split Primary CTA: Launches preferred nav app immediately; chevron switches app */}
            <div className="flex-1 flex items-center h-11 rounded-xl bg-[#007AFF] text-white shadow-[0_4px_16px_rgba(0,122,255,0.25)] overflow-hidden">
              <button
                type="button"
                onClick={() => handleNavigate(preferredNavApp)}
                className="flex-1 h-full px-3 flex items-center justify-center gap-1.5 text-[13px] font-semibold tracking-tight hover:bg-[#0056C6] active:scale-[0.99] transition-all truncate"
              >
                <Navigation className="h-4 w-4 fill-current shrink-0" />
                <span className="truncate">
                  Go · {NAV_APP_LABELS[preferredNavApp]}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowNavMenu(true)}
                aria-label="Switch navigation app"
                className="h-full px-2.5 border-l border-white/20 hover:bg-[#0056C6] active:scale-95 transition-all flex items-center justify-center shrink-0"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Compact Park Here Button */}
            <button
              type="button"
              onClick={() => setIsParkedCaptureOpen(true)}
              title="Mark parked spot"
              className="h-11 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200/80 text-neutral-800 text-[12px] font-semibold tracking-tight flex items-center justify-center gap-1.5 active:scale-95 transition-all shrink-0"
            >
              <Car className="h-4 w-4 text-neutral-700" />
              <span>Park</span>
            </button>
          </>
        )}
      </div>

      {/* Portaled Full-Viewport Navigation App Switcher */}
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
                Choose Default Navigation App
              </div>
              {(
                [
                  { id: "google", label: "Google Maps", icon: <GoogleMapsIcon className="w-5 h-5 text-[#4285F4]" /> },
                  { id: "waze", label: "Waze", icon: <WazeIcon className="w-5 h-5 text-[#33CCFF]" /> },
                  { id: "apple", label: "Apple Maps", icon: <AppleIcon className="w-5 h-5 text-black" /> },
                ] as const
              ).map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => handleNavigate(app.id)}
                  className={cn(
                    "flex items-center justify-between gap-3 px-3 py-3 rounded-2xl hover:bg-neutral-100 active:scale-[0.98] transition-all text-sm font-semibold text-neutral-900 w-full text-left",
                    preferredNavApp === app.id && "bg-blue-50/70 text-[#007AFF]",
                  )}
                >
                  <span className="flex items-center gap-3">
                    {app.icon}
                    {app.label}
                  </span>
                  {preferredNavApp === app.id && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#007AFF]">
                      Default
                    </span>
                  )}
                </button>
              ))}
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
    </div>
  )
}
