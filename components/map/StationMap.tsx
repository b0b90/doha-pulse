"use client";

import { useEffect, useRef, useState } from "react";
import { LocateFixed } from "lucide-react";
import { MapProvider } from "@/contexts/MapContext";
import { LeafletMap } from "@/components/map/LeafletMap";
import { LeafletTileLayer } from "@/components/map/LeafletTileLayer";
import { MapControls } from "@/components/map/MapControls";
import { useLeafletMap } from "@/hooks/useLeafletMap";
import { DEFAULT_MAP_CONFIG } from "@/constants/map-config";
import { TILE_PROVIDERS } from "@/constants/tile-providers";
import type { Station } from "@/types/station";

const ZAP_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>';

const PLUG_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>';

function pinClass(station: Station, selected: boolean): string {
  const base = "dp-pin";
  if (station.status === "reported-broken") return `${base} dp-pin--broken${selected ? " dp-pin--selected" : ""}`;
  if (station.operator === "Tesla") return `${base} dp-pin--tesla${selected ? " dp-pin--selected" : ""}`;
  if ((station.maxKw ?? 0) < 50) return `${base} dp-pin--ac${selected ? " dp-pin--selected" : ""}`;
  return `${base}${selected ? " dp-pin--selected" : ""}`;
}

function StationMarkers({
  stations,
  selectedSlug,
  onSelect,
}: {
  stations: Station[];
  selectedSlug: string | null;
  onSelect: (station: Station) => void;
}) {
  const map = useLeafletMap();
  const markersRef = useRef<import("leaflet").Marker[]>([]);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (!map) return;
    let cancelled = false;

    const setup = async () => {
      const L = await import("leaflet");
      if (cancelled) return;

      // Clear previous markers
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      stations.forEach((station) => {
        const isAc = (station.maxKw ?? 0) < 50;
        const icon = L.divIcon({
          className: "",
          html: `<div class="${pinClass(station, station.slug === selectedSlug)}">${isAc ? PLUG_SVG : ZAP_SVG}</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });
        const marker = L.marker([station.lat, station.lng], { icon });
        marker.on("click", () => onSelectRef.current(station));
        marker.addTo(map);
        markersRef.current.push(marker);
      });
    };

    setup();
    return () => {
      cancelled = true;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
    };
  }, [map, stations, selectedSlug]);

  return null;
}

function FlyToSelected({ station }: { station: Station | null }) {
  const map = useLeafletMap();
  useEffect(() => {
    if (!map || !station) return;
    map.flyTo([station.lat, station.lng], Math.max(map.getZoom(), 14), {
      duration: 0.6,
    });
  }, [map, station]);
  return null;
}

function NearMeButton() {
  const map = useLeafletMap();
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState(false);
  const markerRef = useRef<import("leaflet").Marker | null>(null);

  const locate = () => {
    if (!map || !("geolocation" in navigator)) {
      setError(true);
      return;
    }
    setLocating(true);
    setError(false);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const L = await import("leaflet");
        const latlng: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        if (markerRef.current) markerRef.current.remove();
        markerRef.current = L.marker(latlng, {
          icon: L.divIcon({
            className: "",
            html: '<div style="width:16px;height:16px;background:#8a1538;border:3px solid #fffdf9;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>',
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          }),
        }).addTo(map);
        map.flyTo(latlng, 15, { duration: 0.6 });
        setLocating(false);
      },
      () => {
        setLocating(false);
        setError(true);
      },
      { timeout: 8000 },
    );
  };

  return (
    <button
      type="button"
      onClick={locate}
      className="absolute end-4 top-4 z-[500] flex items-center gap-1.5 rounded-lg border border-sand-deep bg-paper/95 px-3 py-2 text-sm font-medium text-ink shadow-sm hover:bg-sand"
      aria-label="Show my location on the map"
    >
      <LocateFixed className="h-4 w-4" strokeWidth={1.75} />
      {locating ? "Locating…" : error ? "Location unavailable" : "Near me"}
    </button>
  );
}

export interface StationMapProps {
  stations: Station[];
  selected: Station | null;
  onSelect: (station: Station) => void;
}

/**
 * Doha station map. Reuses the starter's LeafletMap / MapControls /
 * MapProvider; pins are Doha Pulse divIcons (maroon DC, slate AC,
 * ink Tesla, ember reported-broken, gold ring when selected).
 */
export function StationMap({ stations, selected, onSelect }: StationMapProps) {
  const osm = TILE_PROVIDERS.find((p) => p.id === "osm") ?? TILE_PROVIDERS[0];
  return (
    <MapProvider>
      <div className="relative h-full w-full overflow-hidden">
        <LeafletMap
          center={DEFAULT_MAP_CONFIG.defaultCenter}
          zoom={DEFAULT_MAP_CONFIG.defaultZoom}
          minZoom={DEFAULT_MAP_CONFIG.minZoom}
          maxZoom={DEFAULT_MAP_CONFIG.maxZoom}
          className="h-full w-full"
        >
          <LeafletTileLayer
            url={osm.url}
            attribution={osm.attribution}
            maxZoom={osm.maxZoom}
          />
        </LeafletMap>
        <StationMarkers
          stations={stations}
          selectedSlug={selected?.slug ?? null}
          onSelect={onSelect}
        />
        <FlyToSelected station={selected} />
        <MapControls />
        <NearMeButton />
      </div>
    </MapProvider>
  );
}
