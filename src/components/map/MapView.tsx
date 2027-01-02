"use client"

import { useEffect, useRef, useCallback } from "react"
import maplibregl from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { useParkingStore } from "@/store/useParkingStore"
import { filterCarparks, getAvailabilityStatus } from "@/lib/carpark-utils"

const CARTO_POSITRON_VECTOR_STYLE =
  "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"

const getMapPadding = (opts: { hasDestination: boolean; hasSelectedCarpark: boolean; drawerExpanded: boolean }) => {
  if (typeof window === "undefined") return { top: 0, bottom: 0, left: 0, right: 0 }
  const isDesktop = window.innerWidth >= 768
  if (isDesktop) {
    return {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    }
  }
  return {
    top: 0,
    bottom: opts.hasDestination
      ? window.innerHeight * (
          opts.drawerExpanded
            ? 0.78
            : opts.hasSelectedCarpark
              ? 0.40
              : 0.32
        )
      : opts.hasSelectedCarpark
        ? window.innerHeight * 0.42
        : 0,
    left: 0,
    right: 0,
  }
}

const STATUS_MUTED: Record<string, { bg: string; shadow: string }> = {
  healthy: { bg: "#10B981", shadow: "rgba(16, 185, 129, 0.4)" },
  limited: { bg: "#F59E0B", shadow: "rgba(245, 158, 11, 0.4)" },
  very_limited: { bg: "#F59E0B", shadow: "rgba(245, 158, 11, 0.4)" },
  full: { bg: "#EF4444", shadow: "rgba(239, 68, 68, 0.4)" },
  unknown: { bg: "#94A3B8", shadow: "rgba(148, 163, 184, 0.2)" },
}

export default function MapView({ drawerExpanded = false }: { drawerExpanded?: boolean }) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])
  const markerElementsRef = useRef<Map<string, HTMLElement>>(new Map())
  const destMarkerRef = useRef<maplibregl.Marker | null>(null)
  const userMarkerRef = useRef<maplibregl.Marker | null>(null)
  const parkedMarkerRef = useRef<maplibregl.Marker | null>(null)

  const {
    destination,
    carparks,
    selectedCarpark,
    setSelectedCarpark,
    setMapView,
    userLocation,
    parkedCar,
    setIsParkedPassOpen,
  } = useParkingStore()

  const clearMarkers = useCallback(() => {
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []
    markerElementsRef.current.clear()
  }, [])

  const clearDestinationMarker = useCallback(() => {
    if (destMarkerRef.current) {
      destMarkerRef.current.remove()
      destMarkerRef.current = null
    }
  }, [])

  const clearUserLocationMarker = useCallback(() => {
    if (userMarkerRef.current) {
      userMarkerRef.current.remove()
      userMarkerRef.current = null
    }
  }, [])

  const clearParkedCarMarker = useCallback(() => {
    if (parkedMarkerRef.current) {
      parkedMarkerRef.current.remove()
      parkedMarkerRef.current = null
    }
  }, [])

  // Initialize Map
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: CARTO_POSITRON_VECTOR_STYLE,
      center: [103.8198, 1.3521],
      zoom: 11,
    })

    map.on("moveend", () => {
      const center = map.getCenter()
      setMapView({
        latitude: center.lat,
        longitude: center.lng,
        zoom: map.getZoom(),
      })
    })

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [setMapView])

  // Handle Destination Marker
  useEffect(() => {
    const map = mapRef.current
    if (!map || !destination) return

    clearDestinationMarker()

    const el = document.createElement("div")
    el.className = "flex items-center justify-center"
    el.innerHTML = `
      <div class="flex items-center justify-center w-[30px] h-[30px] rounded-full transition-all duration-200" style="background: #007AFF; border: 2.5px solid rgba(255,255,255,0.95); box-shadow: 0 4px 14px rgba(0,122,255,0.4), 0 0 0 4px rgba(0,122,255,0.15);">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="none">
          <circle cx="12" cy="12" r="10"/>
        </svg>
      </div>
    `
    const child = el.firstElementChild as HTMLElement

    const marker = new maplibregl.Marker({ element: child })
      .setLngLat([destination.lng, destination.lat])
      .addTo(map)

    destMarkerRef.current = marker

    const popup = new maplibregl.Popup({ offset: 18 }).setText(
      destination.name || destination.address,
    )
    marker.setPopup(popup)

    map.flyTo({
      center: [destination.lng, destination.lat],
      zoom: 15,
      padding: getMapPadding({ hasDestination: true, hasSelectedCarpark: !!selectedCarpark, drawerExpanded }),
      duration: 1500,
    })

    return clearDestinationMarker
  }, [destination, clearDestinationMarker, selectedCarpark, drawerExpanded])

  // Handle User Location Marker
  useEffect(() => {
    const map = mapRef.current
    if (!map || !userLocation) return

    clearUserLocationMarker()

    const el = document.createElement("div")
    el.className = "flex items-center justify-center"
    el.innerHTML = `
      <div class="relative flex items-center justify-center w-[22px] h-[22px]">
        <div class="absolute inset-0 rounded-full bg-blue-500/30 animate-ping"></div>
        <div class="relative w-[14px] h-[14px] rounded-full bg-blue-500 border-[2.5px] border-white shadow-[0_2px_8px_rgba(0,122,255,0.4)]"></div>
      </div>
    `
    const child = el.firstElementChild as HTMLElement

    const marker = new maplibregl.Marker({ element: child })
      .setLngLat([userLocation.lng, userLocation.lat])
      .addTo(map)

    userMarkerRef.current = marker

    if (!destination) {
      map.flyTo({
        center: [userLocation.lng, userLocation.lat],
        zoom: 15,
        padding: getMapPadding({ hasDestination: false, hasSelectedCarpark: !!selectedCarpark, drawerExpanded }),
        duration: 1200,
      })
    }

    return clearUserLocationMarker
  }, [userLocation, clearUserLocationMarker, destination, selectedCarpark, drawerExpanded])

  // Handle Parked Car Marker
  useEffect(() => {
    const map = mapRef.current
    if (!map || !parkedCar) {
      clearParkedCarMarker()
      return
    }

    clearParkedCarMarker()

    const el = document.createElement("div")
    el.className = "flex items-center justify-center cursor-pointer"
    el.innerHTML = `
      <div class="relative flex items-center justify-center w-[34px] h-[34px] group">
        <div class="absolute inset-0 rounded-full bg-blue-500/25 animate-ping"></div>
        <div class="relative w-[30px] h-[30px] rounded-full bg-blue-600 border-[2.5px] border-white shadow-[0_4px_14px_rgba(37,99,235,0.4)] flex items-center justify-center text-white transition-transform active:scale-90">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 11 2 11.5 2 12v4c0 .6.4 1 1 1h2"/>
            <circle cx="7" cy="17" r="2"/>
            <path d="M9 17h6"/>
            <circle cx="17" cy="17" r="2"/>
          </svg>
        </div>
      </div>
    `
    const child = el.firstElementChild as HTMLElement
    child.addEventListener("click", () => {
      setIsParkedPassOpen(true)
    })

    const marker = new maplibregl.Marker({ element: child })
      .setLngLat([parkedCar.lng, parkedCar.lat])
      .addTo(map)

    parkedMarkerRef.current = marker

    return clearParkedCarMarker
  }, [parkedCar, clearParkedCarMarker, setIsParkedPassOpen])

  // Fly to selected carpark
  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedCarpark) return

    const hasDest = !!destination
    map.flyTo({
      center: [selectedCarpark.lng, selectedCarpark.lat],
      zoom: 16,
      padding: getMapPadding({ hasDestination: hasDest, hasSelectedCarpark: true, drawerExpanded }),
      duration: 800,
    })
  }, [selectedCarpark, destination, drawerExpanded])

  // Handle Carpark Markers Creation
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    clearMarkers()

    filterCarparks(carparks).forEach((cp, i) => {
      const el = document.createElement("div")
      // Start with neutral style
      el.innerHTML = `
        <div class="relative flex items-center justify-center rounded-full cursor-pointer transition-all duration-300 animate-marker-in"
             style="animation-delay: ${i * 30}ms;">
          <div class="marker-ping absolute -inset-1 rounded-full pointer-events-none opacity-0"></div>
          <div class="marker-shimmer absolute inset-0 rounded-full bg-white/40 pointer-events-none opacity-0 overflow-hidden"></div>
          <span class="marker-label font-bold text-white z-10 transition-colors duration-300"></span>
        </div>
      `
      const child = el.firstElementChild as HTMLElement

      child.addEventListener("click", () => {
        setSelectedCarpark(cp)
      })

      const marker = new maplibregl.Marker({ element: child })
        .setLngLat([cp.lng, cp.lat])
        .addTo(map)

      markersRef.current.push(marker)
      markerElementsRef.current.set(cp.carparkNo, child)
    })
  }, [carparks, clearMarkers, setSelectedCarpark]) // Removed selectedCarpark to prevent recreation

  // Handle Styling for Selected vs Unselected
  useEffect(() => {
    markerElementsRef.current.forEach((el, carparkNo) => {
      const cp = carparks.find((c) => c.carparkNo === carparkNo)
      if (!cp) return

      const isSelected = cp.carparkNo === selectedCarpark?.carparkNo
      const status = getAvailabilityStatus(cp.lotsAvailable)
      const isMallRatesOnly = status === "unknown" && Boolean(cp.isMall)
      const isUnknown = status === "unknown" && !isMallRatesOnly
      const c = isMallRatesOnly
        ? { bg: "#5856D6", shadow: "rgba(88, 86, 214, 0.35)" }
        : STATUS_MUTED[status]

      const hasVerifiedPrice =
        !cp.rateUnverified &&
        cp.estimatedCost !== null &&
        cp.estimatedCost !== undefined
      const priceText = hasVerifiedPrice
        ? cp.estimatedCost === 0
          ? "Free"
          : `$${cp.estimatedCost!.toFixed(2).replace(/\.00$/, "")}`
        : null

      let labelText = ""
      if (cp.lotsAvailable !== null) {
        if (cp.lotsAvailable === 0) {
          labelText = "Full"
        } else if (priceText) {
          labelText = `${priceText} · ${cp.lotsAvailable}`
        } else {
          labelText = `${cp.lotsAvailable}`
        }
      } else if (isMallRatesOnly) {
        labelText = priceText ? priceText : "P"
      }

      const span = el.querySelector(".marker-label") as HTMLElement
      const shimmer = el.querySelector(".marker-shimmer") as HTMLElement
      const ping = el.querySelector(".marker-ping") as HTMLElement | null

      span.innerText = isUnknown ? "" : labelText
      span.style.whiteSpace = "nowrap"
      span.style.letterSpacing = "-0.01em"

      if (isSelected) {
        el.classList.remove("scale-100", "hover:scale-110")
        el.classList.add("scale-110", "z-20")
        el.classList.remove("z-10")
        el.style.background = c.bg
        el.style.border = "2.5px solid white"
        el.style.boxShadow = `0 6px 18px ${c.shadow}, 0 0 0 4px rgba(255,255,255,0.45)`
        el.style.opacity = "1"
        el.style.width = "auto"
        el.style.minWidth = "38px"
        el.style.height = "30px"
        el.style.padding = isUnknown ? "0" : "0 10px"
        span.style.fontSize = isUnknown ? "0px" : "12px"
        span.style.color = "white"
        shimmer.classList.add("animate-shimmer")
        shimmer.classList.remove("opacity-0")

        if (ping) {
          ping.style.borderColor = c.bg
          ping.style.borderWidth = "2px"
          ping.style.borderStyle = "solid"
          ping.classList.remove("animate-sonic-ping")
          void ping.offsetWidth
          ping.classList.add("animate-sonic-ping")
        }
      } else {
        el.classList.remove("scale-110", "z-20")
        el.classList.add("scale-100", "z-10", "hover:scale-110")
        el.style.background = c.bg
        el.style.border = "2px solid white"
        el.style.boxShadow = `0 2px 8px ${c.shadow}`
        el.style.opacity = selectedCarpark ? "0.4" : "0.96"
        el.style.width = "auto"
        el.style.minWidth = "28px"
        el.style.height = "26px"
        el.style.padding = isUnknown ? "0" : "0 8px"
        span.style.fontSize = isUnknown ? "0px" : "11px"
        span.style.color = "white"
        shimmer.classList.remove("animate-shimmer")
        shimmer.classList.add("opacity-0")

        if (ping) {
          ping.classList.remove("animate-sonic-ping")
          ping.style.opacity = "0"
        }
      }
    })
  }, [selectedCarpark, carparks])

  return (
    <div
      ref={mapContainer}
      className="h-full w-full map-container"
    />
  )
}