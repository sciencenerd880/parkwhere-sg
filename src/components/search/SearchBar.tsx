"use client"

import { useEffect, useRef } from "react"
import { useDestinationSearch } from "@/hooks/useDestinationSearch"
import { useNearbyCarparks } from "@/hooks/useNearbyCarparks"
import { useCurrentLocation } from "@/hooks/useCurrentLocation"
import { useParkingStore } from "@/store/useParkingStore"
import { reverseGeocode } from "@/lib/onemap"
import { Input } from "@/components/ui/input"
import { trackEvent } from "@/lib/analytics"
import { Search, Navigation, MapPin, Loader2, X } from "lucide-react"

export default function SearchBar() {
  const { searchQuery, setSearchQuery, destination } = useParkingStore()
  const {
    suggestions,
    open,
    setOpen,
    isSearchingRemote,
    noResults,
    search,
    submitQuery,
    selectResult,
  } = useDestinationSearch()
  const { loadNearbyCarparks } = useNearbyCarparks()
  const { getCurrentLocation, isLocating, error, clearError } =
    useCurrentLocation()
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const skipSearchRef = useRef(false)

  const handleSelect = (result: {
    lat: number
    lng: number
    name: string
    address: string
  }) => {
    skipSearchRef.current = true
    setSearchQuery(result.name || result.address)
    selectResult(result)
    trackEvent("search_destination", {
      name: result.name,
      address: result.address,
    })
  }

  useEffect(() => {
    if (skipSearchRef.current) {
      skipSearchRef.current = false
      return
    }
    // Never re-open suggestions when searchQuery was set by selecting a destination
    // (e.g. Popular Destinations or Quick chips)
    const activeLabel = (destination?.name || destination?.address || "").trim().toLowerCase()
    if (activeLabel && searchQuery.trim().toLowerCase() === activeLabel) {
      setOpen(false)
      return
    }
    search(searchQuery)
  }, [searchQuery, destination, search, setOpen])

  // Close autocomplete dropdown whenever a destination is selected and load nearby carparks
  useEffect(() => {
    if (!destination) return
    setOpen(false)
    loadNearbyCarparks()

    // Silent 60-second background telemetry refresh (updates lots & EV bays without skeleton flash)
    const interval = setInterval(() => {
      loadNearbyCarparks({ silent: true })
    }, 60_000)
    return () => clearInterval(interval)
  }, [destination, loadNearbyCarparks, setOpen])

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!open) return
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, setOpen])

  const handleCurrentLocation = async () => {
    clearError()
    const loc = await getCurrentLocation()
    if (!loc) return

    const place = await reverseGeocode(loc.lat, loc.lng)
    const result = place || {
      lat: loc.lat,
      lng: loc.lng,
      name: "My Location",
      address: "Current location",
    }

    skipSearchRef.current = true
    setSearchQuery(result.name)
    selectResult(result)
  }

  const handleClearInput = () => {
    setSearchQuery("")
    setOpen(false)
    inputRef.current?.focus()
  }

  useEffect(() => {
    const placeholders = [
      "Search destination or postal code...",
      "e.g. i12 Katong",
      "e.g. Bedok Mall",
      "e.g. ION Orchard",
      "e.g. 428802 (Postal Code)",
      "e.g. Tampines Mall",
    ]
    let index = 0
    const el = inputRef.current
    if (el) el.placeholder = placeholders[0]
    const interval = setInterval(() => {
      index = (index + 1) % placeholders.length
      if (el) el.placeholder = placeholders[index]
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleQueryChange = (value: string) => {
    setSearchQuery(value)
    if (error) clearError()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (suggestions.length > 0) {
      handleSelect(suggestions[0])
      return
    }
    const best = await submitQuery(searchQuery)
    if (best) {
      handleSelect(best)
    }
  }

  const showDropdown =
    open && (suggestions.length > 0 || isSearchingRemote || noResults)

  return (
    <div ref={containerRef} className="relative w-full z-40">
      <form
        onSubmit={handleSubmit}
        className="relative flex items-center gap-2"
      >
        <div className="relative flex-1 group">
          {isSearchingRemote ? (
            <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#007AFF] animate-spin" />
          ) : (
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500 group-focus-within:text-neutral-900 transition-colors" />
          )}
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search destination or postal code..."
            value={searchQuery}
            onChange={(e) => handleQueryChange(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0 || isSearchingRemote) setOpen(true)
            }}
            className="w-full h-12 pl-11 pr-20 rounded-full bg-white/95 backdrop-blur-xl border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)] text-[14px] font-medium tracking-tight text-neutral-900 placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-900/10 focus-visible:border-neutral-400 transition-all"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={handleClearInput}
              aria-label="Clear search"
              className="absolute right-12 top-1/2 -translate-y-1/2 h-7 w-7 flex items-center justify-center rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 active:scale-95 transition-all"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleCurrentLocation}
            disabled={isLocating}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-900 hover:text-white active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            title="Use current location"
          >
            {isLocating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Navigation className="h-4 w-4 fill-current" />
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="absolute top-full left-0 right-0 mt-2.5 bg-white text-neutral-800 text-[13px] px-4 py-3 rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-neutral-200/80 font-medium flex items-start gap-2.5 z-[60] animate-in fade-in zoom-in-95">
          <MapPin className="h-4 w-4 text-tesla-blue shrink-0 mt-0.5" />
          <span className="flex-1 leading-snug">{error.message}</span>
          <button
            type="button"
            onClick={clearError}
            className="text-neutral-400 hover:text-neutral-700 shrink-0 text-sm font-semibold"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}

      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.16)] z-[60] max-h-72 overflow-y-auto border border-neutral-200/90 p-1.5 animate-in fade-in zoom-in-95 duration-150">
          {suggestions.length > 0 && (
            <>
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                Suggested Destinations
              </div>
              {suggestions.map((r, i) => (
                <button
                  key={`${r.name}-${r.lat}-${i}`}
                  type="button"
                  className="w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-xl hover:bg-neutral-100 active:scale-[0.99] transition-all"
                  onClick={() => handleSelect(r)}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-neutral-900 text-[13px] tracking-tight truncate">
                      {r.name || r.address}
                    </div>
                    {r.name && r.address && (
                      <div className="text-[11px] font-normal text-neutral-500 truncate mt-0.5">
                        {r.address}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </>
          )}

          {isSearchingRemote && suggestions.length === 0 && (
            <div className="px-3 py-3 flex items-center gap-2.5 text-[12.5px] font-medium text-neutral-500">
              <Loader2 className="h-4 w-4 text-[#007AFF] animate-spin shrink-0" />
              <span>Searching Singapore places...</span>
            </div>
          )}

          {!isSearchingRemote && noResults && suggestions.length === 0 && (
            <div className="px-3 py-3 text-[12.5px] font-medium text-neutral-500">
              No matching place found — try a postal code or street name.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
