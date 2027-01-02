"use client"

import { useState, useCallback, useRef } from "react"
import { searchDestination } from "@/lib/onemap"
import { mergeSearchResults, searchLocalMalls } from "@/lib/mall-search"
import { useParkingStore } from "@/store/useParkingStore"
import type { OneMapSearchResult } from "@/types"

export function useDestinationSearch() {
  const [suggestions, setSuggestions] = useState<OneMapSearchResult[]>([])
  const [open, setOpen] = useState(false)
  const { setDestination, setIsSearching } = useParkingStore()
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const requestIdRef = useRef(0)

  const search = useCallback((query: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    const requestId = ++requestIdRef.current

    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setSuggestions([])
      setOpen(false)
      return
    }

    // 1. Instant local match against all 104+ curated malls (0ms latency)
    const localMatches = searchLocalMalls(trimmed)
    if (localMatches.length > 0) {
      setSuggestions(localMatches)
      setOpen(true)
    }

    // 2. Debounced remote geocoder (/api/search: OneMap + Nominatim SG fallback)
    timeoutRef.current = setTimeout(async () => {
      try {
        const remoteResults = await searchDestination(trimmed)
        if (requestIdRef.current !== requestId) return
        const merged = mergeSearchResults(localMatches, remoteResults)
        setSuggestions(merged)
        setOpen(merged.length > 0)
      } catch {
        if (requestIdRef.current !== requestId) return
        // Keep instant local mall matches even if remote geocoder fails
        setSuggestions(localMatches)
        setOpen(localMatches.length > 0)
      }
    }, 250)
  }, [])

  const selectResult = useCallback(
    (result: OneMapSearchResult) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      requestIdRef.current += 1
      setDestination({
        lat: result.lat,
        lng: result.lng,
        name: result.name,
        address: result.address,
      })
      setSuggestions([])
      setOpen(false)
    },
    [setDestination],
  )

  return { suggestions, open, setOpen, search, selectResult, setIsSearching }
}
