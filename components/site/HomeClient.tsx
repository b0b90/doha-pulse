"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bike,
  CarTaxiFront,
  MapPin,
  Newspaper,
  PlugZap,
  Search,
  Wrench,
  Zap,
} from "lucide-react";
import { StationMap } from "@/components/map/StationMap";
import { StationCard } from "@/components/site/StationCard";
import { useLanguage } from "@/lib/i18n";
import { filterStations, getDistricts, sortStations } from "@/lib/stations";
import type { BlogPostMeta } from "@/lib/blog";
import type { Station } from "@/types/station";
import { cn } from "@/lib/utils";

const CONNECTOR_OPTIONS = ["CCS2", "Type 2", "CHAdeMO"] as const;

export function HomeClient({
  stations,
  posts,
}: {
  stations: Station[];
  posts: BlogPostMeta[];
}) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [dcFastOnly, setDcFastOnly] = useState(false);
  const [acOnly, setAcOnly] = useState(false);
  const [teslaOnly, setTeslaOnly] = useState(false);
  const [issuesOnly, setIssuesOnly] = useState(false);
  const [district, setDistrict] = useState<string | null>(null);
  const [connector, setConnector] = useState<string | null>(null);
  const [areaTag, setAreaTag] = useState<string | null>(null);
  const [selected, setSelected] = useState<Station | null>(null);

  const districts = useMemo(() => getDistricts(), []);
  const areaTags = useMemo(
    () => [...new Set(stations.map((s) => s.areaTag))].sort(),
    [stations],
  );

  const filtered = useMemo(() => {
    const list = filterStations(stations, {
      query,
      dcFastOnly,
      acOnly,
      teslaOnly,
      issuesOnly,
      district,
      connector,
      areaTag,
    });
    return sortStations(list, "verified-first");
  }, [stations, query, dcFastOnly, acOnly, teslaOnly, issuesOnly, district, connector, areaTag]);

  const verifiedCount = stations.filter((s) => s.status === "verified").length;
  const fastest = Math.max(...stations.map((s) => s.maxKw ?? 0));

  const chip = (active: boolean) =>
    cn(
      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
      active
        ? "border-maroon bg-maroon text-paper"
        : "border-sand-deep bg-paper text-ink hover:bg-sand",
    );

  return (
    <div>
      {/* Intro band — the map is the hero, this is one line of orientation */}
      <section className="border-b border-sand-deep bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <h1 className="font-display max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            Every EV charger in Doha, on one map.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            {t("tagline")} Verified locations, real power and connector specs,
            and honest pricing — no invented tariffs, no live status we cannot
            see.
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-soft">Verified stations</dt>
              <dd className="font-display text-xl font-semibold text-maroon">{verifiedCount}</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-soft">Fastest charger</dt>
              <dd className="font-display text-xl font-semibold text-maroon">{fastest} kW</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-soft">Network</dt>
              <dd className="font-display text-xl font-semibold text-maroon">Kahramaa / Tarsheed</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-soft">Claimed across Qatar</dt>
              <dd className="font-display text-xl font-semibold text-maroon">350+</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Filter bar */}
      <section className="border-b border-sand-deep bg-paper" aria-label="Station filters">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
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
            <button type="button" onClick={() => { setDcFastOnly((v) => !v); setAcOnly(false); }} className={chip(dcFastOnly)} aria-pressed={dcFastOnly}>
              <Zap className="h-4 w-4" strokeWidth={1.75} />
              {t("filterDcFast")}
            </button>
            <button type="button" onClick={() => { setAcOnly((v) => !v); setDcFastOnly(false); }} className={chip(acOnly)} aria-pressed={acOnly}>
              <PlugZap className="h-4 w-4" strokeWidth={1.75} />
              {t("filterAc")}
            </button>
            <button type="button" onClick={() => setTeslaOnly((v) => !v)} className={chip(teslaOnly)} aria-pressed={teslaOnly}>
              Tesla
            </button>
            <button type="button" onClick={() => setIssuesOnly((v) => !v)} className={chip(issuesOnly)} aria-pressed={issuesOnly}>
              {t("filterIssues")}
            </button>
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
              {CONNECTOR_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={areaTag ?? ""}
              onChange={(e) => setAreaTag(e.target.value || null)}
              className="rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
              aria-label="Filter by place type"
            >
              <option value="">All place types</option>
              {areaTags.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Map + side panel */}
      <section className="mx-auto max-w-7xl px-0 sm:px-6" aria-label="Charging station map">
        <div className="grid lg:grid-cols-[1fr_380px]">
          <div className="h-[56vh] min-h-[420px] lg:h-[68vh]">
            <StationMap stations={filtered} selected={selected} onSelect={setSelected} />
          </div>
          <aside className="border-t border-sand-deep bg-paper lg:max-h-[68vh] lg:overflow-y-auto lg:border-s-0 lg:border-t-0 scrollbar-thin" aria-label="Station list">
            <div className="sticky top-0 z-10 border-b border-sand-deep bg-paper px-4 py-2.5 text-sm font-medium text-ink">
              {filtered.length} {t("stationsFound")}
              {selected && (
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="float-end text-maroon hover:underline"
                >
                  {t("clearFilters")}
                </button>
              )}
            </div>
            {filtered.length === 0 ? (
              <p className="px-4 py-8 text-sm text-ink-soft">{t("noStations")}</p>
            ) : (
              filtered.map((s) => (
                <StationCard
                  key={s.id}
                  station={s}
                  selected={selected?.id === s.id}
                  onSelect={setSelected}
                />
              ))
            )}
          </aside>
        </div>
      </section>

      {/* How charging works — a real sequence, so steps are numbered */}
      <section className="border-t border-sand-deep bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            How charging works in Doha
          </h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            <li className="border-t-2 border-maroon pt-4">
              <p className="text-sm font-semibold text-maroon">Step 1</p>
              <h3 className="mt-1 font-semibold text-ink">Find it on this map</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Every pin is a verified location with its real power, connectors
                and status. Fast chargers are maroon, AC is slate blue, and
                stations drivers flagged as broken are amber.
              </p>
            </li>
            <li className="border-t-2 border-maroon pt-4">
              <p className="text-sm font-semibold text-maroon">Step 2</p>
              <h3 className="mt-1 font-semibold text-ink">Check the Tarsheed app</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Live availability and the price for that station live in
                Kahramaa&apos;s Tarsheed app — green means available, orange
                busy, grey down. We do not claim live status we cannot see.
              </p>
            </li>
            <li className="border-t-2 border-maroon pt-4">
              <p className="text-sm font-semibold text-maroon">Step 3</p>
              <h3 className="mt-1 font-semibold text-ink">Plug in — CCS2 in most cases</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                CCS2 is the dominant DC connector in Doha, Type 2 for AC.
                Expect 80% in 20–40 minutes on a fast charger — and often less
                than the nameplate speed in practice.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Latest blog */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            {t("latestFromBlog")}
          </h2>
          <Link href="/blog" className="text-sm font-medium text-maroon hover:underline">
            {t("viewAll")}
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article key={post.slug} className="border-t-2 border-gold pt-4">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-sand px-2 py-0.5 text-xs font-medium text-ink-soft">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-ink">
                <Link href={`/blog/${post.slug}`} className="hover:text-maroon">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
              <p className="mt-3 text-xs text-ink-soft">
                {new Date(post.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Tools teaser */}
      <section className="border-t border-sand-deep bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Plan your charge
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <Link href="/tools/charging-time" className="group border-t-2 border-maroon pt-4">
              <Zap className="h-5 w-5 text-maroon" strokeWidth={1.75} />
              <h3 className="mt-2 font-semibold text-ink group-hover:text-maroon">Charging-time estimator</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Battery size, current charge and charger power — how long to 80% or 100%.
              </p>
            </Link>
            <Link href="/tools/charging-cost" className="group border-t-2 border-maroon pt-4">
              <Wrench className="h-5 w-5 text-maroon" strokeWidth={1.75} />
              <h3 className="mt-2 font-semibold text-ink group-hover:text-maroon">Charging-cost estimator</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Honest about Doha pricing: no made-up tariff. You enter the price; we do the maths.
              </p>
            </Link>
            <Link href="/tools/connectors" className="group border-t-2 border-maroon pt-4">
              <PlugZap className="h-5 w-5 text-maroon" strokeWidth={1.75} />
              <h3 className="mt-2 font-semibold text-ink group-hover:text-maroon">Connector guide</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                CCS2 vs Type 2 vs CHAdeMO — which plug your car needs in Doha.
              </p>
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 border-t border-sand-deep pt-6 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-maroon" strokeWidth={1.75} />
              Doha, Qatar — one city, one map
            </span>
            <span className="inline-flex items-center gap-2">
              <Bike className="h-4 w-4 text-maroon" strokeWidth={1.75} />
              E-bikes &amp; scooters, covered
            </span>
            <span className="inline-flex items-center gap-2">
              <CarTaxiFront className="h-4 w-4 text-maroon" strokeWidth={1.75} />
              Self-driving, covered
            </span>
            <span className="inline-flex items-center gap-2">
              <Newspaper className="h-4 w-4 text-maroon" strokeWidth={1.75} />
              News that drivers can use
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
