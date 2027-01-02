"use client"

import { cn } from "@/lib/utils"
import { CornerUpRight, Zap } from "lucide-react"
import type { CarparkWithDistance } from "@/types"
import { getAvailabilityStatus } from "@/lib/carpark-utils"
import { formatCarparkTitle, formatDistance } from "@/lib/formatters"

interface CarparkCardProps {
  carpark: CarparkWithDistance
  isSelected: boolean
  isBestPick?: boolean
  onSelect: (cp: CarparkWithDistance) => void
  index?: number
}

const statusConfig: Record<
  string,
  { badge: string; dot: string }
> = {
  healthy: {
    badge: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    dot: "bg-emerald-500",
  },
  limited: {
    badge: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    dot: "bg-amber-500",
  },
  very_limited: {
    badge: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    dot: "bg-amber-500",
  },
  full: {
    badge: "bg-rose-500/10 text-rose-700 border-rose-500/20",
    dot: "bg-rose-500",
  },
  unknown: {
    badge: "bg-neutral-100 text-neutral-500 border-neutral-200/70",
    dot: "bg-neutral-400",
  },
}

export default function CarparkCard({
  carpark,
  isSelected,
  isBestPick = false,
  onSelect,
  index = 0,
}: CarparkCardProps) {
  const status = getAvailabilityStatus(carpark.lotsAvailable)
  const isMallRatesOnly = status === "unknown" && Boolean(carpark.isMall)
  const config = statusConfig[status]
  const displayTitle = formatCarparkTitle(carpark.address, carpark.mallName)
  const ev = carpark.evCharging && carpark.evCharging.totalLots > 0 ? carpark.evCharging : null

  return (
    <button
      type="button"
      onClick={() => onSelect(carpark)}
      className={cn(
        "w-full text-left px-4 py-3 flex items-start justify-between gap-3 transition-colors duration-150 animate-card-enter border-b border-neutral-100 last:border-b-0 active:bg-neutral-100/80",
        isSelected
          ? "bg-blue-50/45 relative after:absolute after:left-0 after:top-2 after:bottom-2 after:w-1 after:bg-[#007AFF] after:rounded-r"
          : "bg-white hover:bg-neutral-50/80",
      )}
      style={{ animationDelay: `${index * 25}ms` }}
    >
      {/* Left Column: Consistent 3-Line Glance Hierarchy */}
      <div className="flex-1 min-w-0">
        {/* Line 1: Clean Human Title + Optional Best Pick Tag */}
        <div className="flex items-center gap-1.5 min-w-0">
          <h3 className="text-[15px] font-semibold tracking-tight text-neutral-900 truncate leading-snug">
            {displayTitle}
          </h3>
          {isBestPick && (
            <span className="shrink-0 px-1.5 py-0.5 rounded-md text-[10px] font-bold tracking-tight bg-blue-50 text-[#007AFF]">
              Best Pick
            </span>
          )}
        </div>

        {/* Line 2: Approach / Distance / Savings */}
        <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-neutral-500 min-w-0">
          {carpark.entranceLabel ? (
            <span className="inline-flex items-center gap-1 text-neutral-600 font-medium truncate">
              <CornerUpRight className="h-3 w-3 text-[#007AFF] shrink-0" />
              <span className="truncate">{carpark.entranceLabel}</span>
            </span>
          ) : (
            <span className="text-neutral-500 font-medium truncate">
              {carpark.rateUnverified ? "Check gantry signage" : carpark.rateSummary || "Public car park"}
            </span>
          )}
          <span className="text-neutral-300 shrink-0">·</span>
          <span className="font-medium text-neutral-500 tabular-nums shrink-0">
            {formatDistance(carpark.distance)}
          </span>
          {carpark.savingsVsNearbyMall && (
            <span className="shrink-0 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md tabular-nums">
              Save ${carpark.savingsVsNearbyMall.toFixed(2)}
            </span>
          )}
        </div>

        {/* Line 3 (Conditional): Clean Inline EV Telemetry Strip (No Loud Pill Soup) */}
        {ev && (
          <div className="mt-1 flex items-center gap-1 text-[11.5px] font-medium tabular-nums">
            <Zap
              className={cn(
                "h-3 w-3 shrink-0",
                ev.availableLots > 0
                  ? "text-emerald-600 fill-emerald-600"
                  : "text-amber-500 fill-amber-500",
              )}
            />
            <span
              className={cn(
                "font-semibold",
                ev.availableLots > 0 ? "text-emerald-700" : "text-amber-700",
              )}
            >
              {ev.availableLots}/{ev.totalLots} EV
            </span>
            {ev.maxPowerKw && (
              <>
                <span className="text-neutral-300">·</span>
                <span className="text-neutral-500">
                  up to {Math.round(ev.maxPowerKw)}kW{ev.hasFastDc ? " DC" : " AC"}
                </span>
              </>
            )}
          </div>
        )}

        {carpark.perEntryNudge && (
          <p className="mt-1 text-[11px] font-semibold text-amber-700 leading-snug">
            ⏱ {carpark.perEntryNudge}
          </p>
        )}
      </div>

      {/* Right Column: Price Hero + Single Status Pill */}
      <div className="flex flex-col items-end shrink-0 pt-0.5">
        {carpark.rateUnverified ? (
          <span className="text-[12px] font-medium text-neutral-400 leading-none">
            Rates unverified
          </span>
        ) : (
          carpark.estimatedCost !== undefined &&
          carpark.estimatedCost !== null && (
            <span className="text-[16px] font-bold tracking-tight text-neutral-900 leading-none tabular-nums">
              {carpark.estimatedCost === 0 ? (
                <span className="text-emerald-600">Free</span>
              ) : (
                `$${carpark.estimatedCost.toFixed(2)}`
              )}
            </span>
          )
        )}

        <div
          className={cn(
            "mt-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-tight inline-flex items-center gap-1 border tabular-nums",
            config.badge,
          )}
        >
          <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", config.dot)} />
          <span>
            {carpark.lotsAvailable !== null
              ? carpark.lotsAvailable === 0
                ? "Full"
                : `${carpark.lotsAvailable} ${carpark.lotsAvailable === 1 ? "lot" : "lots"}`
              : isMallRatesOnly
                ? "No live count"
                : "—"}
          </span>
        </div>
      </div>
    </button>
  )
}
