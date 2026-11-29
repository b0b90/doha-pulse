"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation, PlugZap, Zap } from "lucide-react";
import type { Station } from "@/types/station";
import { googleMapsDirectionsUrl } from "@/types/station";
import { PricingBadge, StatusBadge } from "@/components/site/StatusBadge";
import { cn } from "@/lib/utils";

interface StationCardProps {
  station: Station;
  selected?: boolean;
  onSelect?: (station: Station) => void;
  showDirections?: boolean;
}

/**
 * One station, as a list row (directory / map side panel).
 * Rows with hairline dividers, not a grid of identical cards.
 */
export function StationCard({
  station,
  selected,
  onSelect,
  showDirections = true,
}: StationCardProps) {
  const content = (
    <div
      className={cn(
        "w-full border-b border-sand-deep px-4 py-4 text-start transition-colors last:border-b-0",
        selected ? "bg-maroon-soft" : "bg-paper hover:bg-sand/60",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={station.status} />
            <PricingBadge pricing={station.pricing} />
          </div>
          <h3 className="mt-2 text-base font-semibold leading-snug text-ink">
            {station.name.en}
          </h3>
          <p className="text-sm text-ink-soft" lang="ar" dir="rtl">
            {station.name.ar}
          </p>
        </div>
        <div className="shrink-0 text-end">
          <div className="flex items-center justify-end gap-1 text-maroon">
            <Zap className="h-4 w-4" strokeWidth={2} />
            <span className="font-display text-2xl font-semibold leading-none">
              {station.maxKw ?? "—"}
            </span>
            <span className="text-xs font-medium text-ink-soft">kW</span>
          </div>
          <span className="mt-1 block text-xs text-ink-soft">
            {station.reportedKw
              ? `Reported ${station.reportedKw} kW`
              : "Reported power — not yet"}
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
          {station.district}
        </span>
        <span className="inline-flex items-center gap-1">
          <PlugZap className="h-3.5 w-3.5" strokeWidth={1.75} />
          {station.connectors
            .map((c) => `${c.type}${c.count ? ` ×${c.count}` : ""} ${c.kw} kW`)
            .join(" · ")}
        </span>
        <span>{station.operator}</span>
      </div>

      {station.coordsApproximate && (
        <p className="mt-2 text-xs text-ink-soft">
          Pin is approximate — the charger is in this area.
        </p>
      )}

      <div className="mt-3 flex items-center gap-3">
        <span className="inline-flex items-center gap-1 text-sm font-medium text-maroon">
          View station
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
        </span>
        {showDirections && (
          <a
            href={googleMapsDirectionsUrl(station)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-maroon"
          >
            <Navigation className="h-4 w-4" strokeWidth={1.75} />
            Directions
          </a>
        )}
      </div>
    </div>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={() => onSelect(station)} className="block w-full">
        {content}
      </button>
    );
  }

  return (
    <Link href={`/stations/${station.slug}`} className="block">
      {content}
    </Link>
  );
}
