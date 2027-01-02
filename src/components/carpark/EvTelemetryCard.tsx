"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { formatOperatorName, formatPlugShortName } from "@/lib/formatters"
import type { EvChargingInfo } from "@/types"
import { ChevronDown, Zap } from "lucide-react"

interface EvTelemetryCardProps {
  ev: EvChargingInfo
  embedded?: boolean
}

/**
 * Renders up to 6 compact visual stall dots (filled emerald = free, hollow neutral = occupied)
 * so drivers can scan EV availability in 0.3 seconds.
 */
function StallDots({ available, total }: { available: number; total: number }) {
  const cap = Math.min(total, 6)
  const filled = Math.min(available, cap)
  return (
    <span className="inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
      {Array.from({ length: cap }).map((_, idx) => (
        <span
          key={idx}
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            idx < filled
              ? "bg-emerald-500"
              : "bg-neutral-300",
          )}
        />
      ))}
    </span>
  )
}

export default function EvTelemetryCard({ ev, embedded = false }: EvTelemetryCardProps) {
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false)

  // Group clean brand names with accurate per-operator bay counts
  const operatorStats = new Map<string, { available: number; total: number }>()
  for (const conn of ev.connectors) {
    const brand = formatOperatorName(conn.operator)
    const prev = operatorStats.get(brand) ?? { available: 0, total: 0 }
    operatorStats.set(brand, {
      available: prev.available + conn.available,
      total: prev.total + conn.total,
    })
  }
  const operators = [...operatorStats.entries()]

  const filteredConnectors = selectedOperator
    ? ev.connectors.filter((c) => formatOperatorName(c.operator) === selectedOperator)
    : ev.connectors

  const visibleConnectors = expanded
    ? filteredConnectors
    : filteredConnectors.slice(0, 3)
  const hiddenCount = filteredConnectors.length - visibleConnectors.length

  return (
    <div className={cn(!embedded && "pt-3 mt-3 border-t border-neutral-100")}>
      {/* Single-line Header (never wraps at 390px) */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Zap className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600 shrink-0" />
          <span className="text-[12px] font-bold text-neutral-900 tracking-tight whitespace-nowrap">
            EV Charging
          </span>
          {ev.position && (
            <span className="text-[11px] font-medium text-neutral-500 truncate">
              · {ev.position}
            </span>
          )}
        </div>

        <span
          className={cn(
            "shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold tabular-nums whitespace-nowrap",
            ev.availableLots > 0 ? "text-emerald-700" : "text-amber-700",
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              ev.availableLots > 0 ? "bg-emerald-500" : "bg-amber-500",
            )}
          />
          {ev.availableLots}/{ev.totalLots} open
        </span>
      </div>

      {/* Clean Operator Filter Chips (only when multiple networks exist) */}
      {operators.length > 1 && (
        <div className="mt-2 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {operators.map(([brand, stats]) => {
            const isActive = selectedOperator === brand
            return (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedOperator(isActive ? null : brand)}
                className={cn(
                  "shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold transition-all active:scale-95 border tabular-nums",
                  isActive
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-neutral-100/90 text-neutral-700 border-transparent hover:bg-neutral-200/70",
                )}
              >
                {brand} {stats.available}/{stats.total}
              </button>
            )
          })}
        </div>
      )}

      {/* Scannable Telemetry Rows with Visual Stall Dots */}
      <div className="mt-2 divide-y divide-neutral-100">
        {visibleConnectors.map((conn, idx) => {
          const brand = formatOperatorName(conn.operator)
          const plug = formatPlugShortName(conn.plugType)
          const speedLabel = conn.powerKw
            ? `${Math.round(conn.powerKw)}kW ${conn.powerType !== "Unknown" ? conn.powerType : ""}`.trim()
            : conn.powerType !== "Unknown"
              ? conn.powerType
              : ""

          return (
            <div
              key={`${plug}-${conn.powerKw}-${brand}-${idx}`}
              className="py-1.5 flex items-center justify-between gap-2 text-[11.5px] tabular-nums"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-semibold text-neutral-900 shrink-0">
                  {plug}
                </span>
                {speedLabel && (
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0",
                      conn.powerType === "DC"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-neutral-100 text-neutral-600",
                    )}
                  >
                    {speedLabel}
                  </span>
                )}
                <span className="text-neutral-500 font-medium truncate">
                  {brand}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <StallDots available={conn.available} total={conn.total} />
                <span
                  className={cn(
                    "font-bold w-8 text-right",
                    conn.available > 0 ? "text-neutral-900" : "text-neutral-400",
                  )}
                >
                  {conn.available}/{conn.total}
                </span>
                <span className="text-neutral-500 font-medium w-11 text-right">
                  {conn.priceKwh !== null ? `$${conn.priceKwh.toFixed(2)}` : "—"}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Progressive Disclosure Toggle — ensures 100% of chargers are reachable */}
      {(hiddenCount > 0 || (expanded && filteredConnectors.length > 3)) && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 w-full flex items-center justify-center gap-1 py-1 text-[11px] font-semibold text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <span>
            {expanded
              ? "Show fewer chargers"
              : `Show all ${filteredConnectors.length} charger tiers`}
          </span>
          <ChevronDown
            className={cn(
              "h-3 w-3 transition-transform duration-150",
              expanded && "rotate-180",
            )}
          />
        </button>
      )}
    </div>
  )
}
