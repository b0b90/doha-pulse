"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { StationCard } from "@/components/site/StationCard";
import { useLanguage } from "@/lib/i18n";
import {
  filterStations,
  getDistricts,
  sortStations,
  type StationSort,
} from "@/lib/stations";
import type { Station } from "@/types/station";

export function DirectoryClient({ stations }: { stations: Station[] }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState<string | null>(null);
  const [connector, setConnector] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [sort, setSort] = useState<StationSort>("verified-first");

  const districts = useMemo(() => getDistricts(), []);

  const filtered = useMemo(
    () =>
      sortStations(
        filterStations(stations, { query, district, connector, status }),
        sort,
      ),
    [stations, query, district, connector, status, sort],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Search stations</span>
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" strokeWidth={1.75} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full rounded-lg border border-sand-deep bg-paper py-2 pe-3 ps-9 text-sm text-ink placeholder:text-ink-soft focus:border-maroon focus:outline-none"
          />
        </label>
        <select
          value={district ?? ""}
          onChange={(e) => setDistrict(e.target.value || null)}
          className="rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
          aria-label="Filter by district"
        >
          <option value="">{t("filterAllDistricts")}</option>
          {districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <select
          value={connector ?? ""}
          onChange={(e) => setConnector(e.target.value || null)}
          className="rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
          aria-label="Filter by connector"
        >
          <option value="">{t("filterAllConnectors")}</option>
          {["CCS2", "Type 2", "CHAdeMO"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={status ?? ""}
          onChange={(e) => setStatus(e.target.value || null)}
          className="rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
          aria-label="Filter by verification status"
        >
          <option value="">All statuses</option>
          <option value="verified">Verified</option>
          <option value="unverified">Unverified</option>
          <option value="reported-broken">Reported broken</option>
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as StationSort)}
          className="rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
          aria-label="Sort stations"
        >
          <option value="verified-first">{t("sortVerifiedFirst")}</option>
          <option value="power-desc">{t("sortPowerDesc")}</option>
          <option value="power-asc">{t("sortPowerAsc")}</option>
          <option value="name-asc">{t("sortName")}</option>
        </select>
      </div>

      <p className="mt-4 text-sm text-ink-soft" role="status">
        {filtered.length} {t("stationsFound")}
        {filtered.length === 0 && ` — ${t("noStations")}`}
      </p>

      <div className="mt-2 divide-y divide-sand-deep border-y border-sand-deep">
        {filtered.map((s) => (
          <StationCard key={s.id} station={s} />
        ))}
      </div>

      {filtered.length > 0 && (
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Every station on this page is a real, named location. Power figures
          are nameplate ratings from Kahramaa, Tesla, PlugShare driver
          check-ins, or the station operator — reported power is shown
          separately where drivers have reported it. Pricing is never guessed:
          a station says &ldquo;Free (reported)&rdquo; or &ldquo;Check Tarsheed
          app&rdquo;. Live availability is in the Tarsheed app.
        </p>
      )}
    </div>
  );
}
