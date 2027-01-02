"use client"

import { useState, useCallback, useRef } from "react"
import { searchDestination } from "@/lib/onemap"
import { mergeSearchResults, searchLocalMalls } from "@/lib/mall-search"
import { useParkingStore } from "@/store/useParkingStore"
import type { OneMapSearchResult } from "@/types"

export function useDestinationSearch() {
  const [suggestions, setSuggestions] = useState<OneMapSearchResult[]>([])
  const [open, setOpen] = useState(false)
  const [isSearchingRemote, setIsSearchingRemote] = useState(false)
  const [noResults, setNoResults] = useState(false)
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
      setIsSearchingRemote(false)
      setNoResults(false)
      return
    }

    setNoResults(false)

    // 1. Instant local match against all 104+ curated malls (0ms latency)
    const localMatches = searchLocalMalls(trimmed)
    if (localMatches.length > 0) {
      setSuggestions(localMatches)
      setOpen(true)
    } else {
      setSuggestions([])
      setOpen(true)
    }

    setIsSearchingRemote(true)

    // 2. Debounced remote geocoder (/api/search: OneMap + Nominatim SG fallback)
    timeoutRef.current = setTimeout(async () => {
      try {
        const remoteResults = await searchDestination(trimmed)
        if (requestIdRef.current !== requestId) return
        const merged = mergeSearchResults(localMatches, remoteResults)
        setSuggestions(merged)
        setNoResults(merged.length === 0)
        setOpen(true)
      } catch {
        if (requestIdRef.current !== requestId) return
        setSuggestions(localMatches)
        setNoResults(localMatches.length === 0)
        setOpen(localMatches.length > 0)
      } finally {
        if (requestIdRef.current === requestId) {
          setIsSearchingRemote(false)
        }
      }
    }, 220)
  }, [])

  /**
   * Immediately resolves a query on Enter / keyboard Search without waiting for
   * the debounce timer, returning the best match if available.
   */
  const submitQuery = useCallback(
    async (query: string): Promise<OneMapSearchResult | null> => {
      const trimmed = query.trim()
      if (trimmed.length < 2) return null

      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      const requestId = ++requestIdRef.current

      const localMatches = searchLocalMalls(trimmed)
      if (localMatches.length > 0) {
        setIsSearchingRemote(false)
        setNoResults(false)
        return localMatches[0]
      }

      setIsSearchingRemote(true)
      setNoResults(false)
      setOpen(true)

      try {
        const remoteResults = await searchDestination(trimmed)
        if (requestIdRef.current !== requestId) return null
        if (remoteResults.length > 0) {
          setSuggestions(remoteResults)
          setNoResults(false)
          return remoteResults[0]
        }
        setSuggestions([])
        setNoResults(true)
        return null
      } catch {
        if (requestIdRef.current !== requestId) return null
        setNoResults(true)
        return null
      } finally {
        if (requestIdRef.current === requestId) {
          setIsSearchingRemote(false)
        }
      }
    },
    [],
  )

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
      setIsSearchingRemote(false)
      setNoResults(false)
      setOpen(false)
    },
    [setDestination],
  )

  return {
    suggestions,
    open,
    setOpen,
    isSearchingRemote,
    noResults,
    search,
    submitQuery,
    selectResult,
    setIsSearching,
  }
}
